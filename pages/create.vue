<script setup lang="ts">
import type { FormError, FormSubmitEvent } from '#ui/types'

import services from '~/services'

const visualize = ref(false)
const imagens = ref<File[]>([])

const handleResize = () => {
	visualize.value = window.innerWidth >= 1024
}

function onPictureChange(event: Event) {
	const input = event.target as HTMLInputElement

	if (!input.files) return

	imagens.value = Array.from(input.files)
	// input.value = ''
}

function removeFile(indexToRemove: number) {
	const input = document.querySelector<HTMLInputElement>('input[type="file"][name="imagens"]')

	if (!input) return

	const dt = new DataTransfer()

	Array.from(input.files || []).forEach((file, index) => {
		if (index !== indexToRemove) {
			dt.items.add(file)
		}
	})

	input.files = dt.files
	imagens.value = Array.from(input.files)
}

function onAudioChange(event: Event) {
	const target = event.target as HTMLInputElement
	const file = target.files?.[0]

	if (file) {
		const reader = new FileReader()
		reader.onload = e => {
			memoria.audio.value = e.target?.result as string
		}
		reader.readAsDataURL(file)
	}
}

function formatPrice(price: number) {
	return new Intl.NumberFormat('pt-BR', {
		style: 'currency',
		currency: 'BRL',
	}).format(price / 100)
}

const totalPrice = computed(() => {
	return Object.keys(memoria).reduce((acc, key) => {
		if (memoria[key].active && memoria[key].value) {
			acc += memoria[key].price || 0
		}
		return acc
	}, 0)
})

const cliente = reactive<{ [key: string]: { value: string } }>({
	nome: {
		value: '',
	},
	telefone: {
		value: '',
	},
	email: {
		value: '',
	},
	cpf: {
		value: '',
	},
})

const cpfMask = computed({
	get() {
		let cpf = cliente.cpf.value.replace(/\D/g, '')

		if (cpf.length <= 3) {
			return cpf
		} else if (cpf.length <= 6) {
			return cpf.replace(/(\d{3})(\d+)/, '$1.$2')
		} else if (cpf.length <= 9) {
			return cpf.replace(/(\d{3})(\d{3})(\d+)/, '$1.$2.$3')
		} else {
			return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{0,2})/, '$1.$2.$3-$4')
		}
	},
	set(value: string) {
		cliente.cpf.value = value.slice(0, 14)
	},
})

function validateCpf(value: string): boolean {
	const cpf = value.replace(/\D/g, '')

	if (/^(\d)\1{10}$/.test(cpf)) return false

	if (cpf.length !== 11) return false

	const cpfArray = Array.from(cpf).map(Number)

	const firstDigit = cpfArray.slice(0, 9).reduce((acc, digit, index) => {
		acc += digit * (10 - index)
		return acc
	}, 0)

	const firstDigitRest = (firstDigit * 10) % 11

	if (firstDigitRest === 10) {
		if (cpfArray[9] !== 0) {
			return false
		}
	} else if (cpfArray[9] !== firstDigitRest) {
		return false
	}

	const secondDigit = cpfArray.slice(0, 10).reduce((acc, digit, index) => {
		acc += digit * (11 - index)
		return acc
	}, 0)

	const secondDigitRest = (secondDigit * 10) % 11

	if (secondDigitRest === 10) {
		if (cpfArray[10] !== 0) return false
	} else if (cpfArray[10] !== secondDigitRest) {
		return false
	}

	return true
}

const phoneMask = computed({
	get() {
		let phone = cliente.telefone.value.replace(/\D/g, '').slice(0, 11)
		if (!phone) return ''

		if (phone.length <= 2) {
			return '(' + phone
		}

		const ddd = phone.slice(0, 2)
		const rest = phone.slice(2)

		if (rest.length <= 4) {
			return `(${ddd}) ${rest}`
		} else if (rest.length <= 8) {
			return `(${ddd}) ${rest.slice(0, 4)}-${rest.slice(4)}`
		} else {
			return `(${ddd}) ${rest.slice(0, 5)}-${rest.slice(5, 9)}`
		}
	},
	set(value) {
		cliente.telefone.value = value.slice(0, 15)
	},
})

const memoria = reactive<{ [key: string]: { value: string; active?: boolean; price?: number } }>({
	dataInicialRelacionamento: {
		value: '',
		active: false,
		price: 0,
	},
	nomeCasal: {
		value: '',
	},
	mensagem: {
		value: '',
	},
	youtube: {
		value: '',
		active: false,
		price: 350,
	},
	audio: {
		value: '',
		active: false,
		price: 350,
	},
})

const youtubeVideoId = computed(() => {
	if (!memoria.youtube.value) {
		return ''
	}

	const regex = /v=([^&]+)/
	const url = regex.exec(memoria.youtube.value)

	if (url) {
		return url[1]
	}
})

type State = {
	cliente: typeof cliente
	memoria: typeof memoria
}

const validate = (state: Partial<State>) => {
	const errors: FormError[] = []

	if (!state.cliente?.nome.value.trim()) {
		errors.push({ name: 'nome', message: 'Nome é obrigatório' })
	}

	const email = state.cliente?.email.value
	const emailRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/
	if (!email) {
		errors.push({ name: 'email', message: 'Email é obrigatório' })
	} else if (!emailRegex.test(email.trim())) {
		errors.push({ name: 'email', message: 'Email inválido' })
	}

	const telefone = state.cliente?.telefone.value
	if (!telefone) {
		errors.push({ name: 'telefone', message: 'Telefone é obrigatório' })
	} else if (telefone.length < 15) {
		errors.push({ name: 'telefone', message: 'Telefone inválido' })
	}

	const cpf = state.cliente?.cpf.value
	if (!cpf) {
		errors.push({ name: 'cpf', message: 'CPF é obrigatório' })
	} else if (!validateCpf(cpf)) {
		errors.push({ name: 'cpf', message: 'CPF inválido' })
	}

	if (imagens.value.length === 0) {
		errors.push({ name: 'imagens', message: 'Imagem é obrigatória' })
	}

	if (!state.memoria?.nomeCasal.value.trim()) {
		errors.push({ name: 'nomeCasal', message: 'Titulo é obrigatório' })
	}

	if (!state.memoria?.mensagem.value.trim()) {
		errors.push({ name: 'mensagem', message: 'Mensagem é obrigatória' })
	}

	return errors
}

async function onSubmit(event: FormSubmitEvent<State>) {
	const memoriaPayload = Object.keys(event.data.memoria).reduce((acc, key) => {
		if ((memoria[key].active === undefined || memoria[key].active === true) && memoria[key].value) {
			acc[key] = memoria[key].value
		}
		return acc
	}, {} as { [key: string]: string })

	const clientePayload = Object.keys(event.data.cliente).reduce((acc, key) => {
		acc[key] = cliente[key].value

		return acc
	}, {} as { [key: string]: string })

	services.memorias
		.create(memoriaPayload, clientePayload, imagens.value)
		.then(url => {
			window.location.replace(url)
		})
		.catch(() => {
			console.log('Erro ao criar memoria')
		})
}

const getImageUrl = (file: File) => URL.createObjectURL(file)

onMounted(() => {
	handleResize()
	window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
	window.removeEventListener('resize', handleResize)
})
</script>

<template>
	<div id="Home" class="w-screen h-screen lg:flex relative overflow-x-hidden">
		<main class="relative w-full h-screen lg:h-auto flex flex-col">
			<header class="w-full py-8 flex flex-row justify-center gap-4 text-primary-500 select-none">
				<span>
					<UIcon name="i-mage-heart-square-fill" class="size-12" />
				</span>
				<h1 class="font-bold text-4xl pt-1">Memorias</h1>
			</header>

			<div class="mt-8 mb-16 px-[8vw] text-center">
				<h2 class="text-3xl font-medium">Criação</h2>
				<p class="mt-4">Personalize sua memoria com os dados do casal.</p>
			</div>
			<UForm
				:validate="validate"
				:state="{ cliente, memoria }"
				class="h-full w-full px-[8vw] flex flex-col gap-12 overflow-y-auto"
				@submit="onSubmit"
			>
				<div>
					<p class="mb-4 font-semibold">Dados do Cliente</p>

					<div class="flex flex-row gap-8">
						<UFormField class="w-6/12" label="Nome" size="xl" name="nome" required>
							<UInput variant="soft" v-model="cliente.nome.value" placeholder="Digite seu nome" />
						</UFormField>
						<UFormField class="w-6/12" label="Email" size="xl" name="email" required>
							<UInput variant="soft" v-model="cliente.email.value" placeholder="Digite seu email" />
						</UFormField>
					</div>
				</div>
				<div class="flex flex-row gap-8">
					<UFormField class="w-6/12" label="Telefone" size="xl" name="telefone" required>
						<UInput variant="soft" v-model="phoneMask" placeholder="Digite seu telefone" maxlength="15" />
					</UFormField>
					<UFormField class="w-6/12" label="CPF" size="xl" name="cpf" required>
						<UInput variant="soft" v-model="cpfMask" placeholder="Digite seu CPF" maxlength="14" />
					</UFormField>
				</div>

				<div>
					<p class="mb-4 font-semibold">Dados da Memoria</p>

					<UFormField label="Foto" name="imagens" size="xl">
						<UInput type="file" accept="image/jpeg, image/png, image/webp" @change="onPictureChange" multiple />
					</UFormField>

					<div class="flex flex-row items-end mt-4 gap-4">
						<div
							v-for="(imagem, index) in imagens"
							:key="imagem.name + index"
							class="relative cursor-pointer group"
							@click="removeFile(index)"
						>
							<div
								class="invisible group-hover:visible absolute w-full h-full bg-black/20 rounded-lg flex items-center justify-center @container"
							>
								<UIcon name="i-mage-cancel" class="text-red-600 w-6/12 h-6/12" />
							</div>
							<img :src="getImageUrl(imagem)" class="aspect-square w-20 object-cover rounded-lg" />
						</div>
					</div>
				</div>

				<div class="flex flex-row items-end">
					<div class="pb-3 mr-6">
						<USwitch v-model="memoria.dataInicialRelacionamento.active" />
					</div>
					<div :class="{ 'opacity-50': !memoria.dataInicialRelacionamento.active }">
						<UFormField label="Data Inicial" size="xl" name="dataInicialRelacionamento">
							<UInput
								type="datetime-local"
								variant="soft"
								v-model="memoria.dataInicialRelacionamento.value"
								:disabled="!memoria.dataInicialRelacionamento.active"
							/>
						</UFormField>
					</div>
				</div>

				<div class="w-full">
					<UFormField label="Titulo" size="xl" name="nomeCasal" required>
						<UInput variant="soft" v-model="memoria.nomeCasal.value" placeholder="Digite o titulo da memoria" />
					</UFormField>
				</div>
				<div class="w-full">
					<UFormField label="Mensagem" size="xl" name="mensagem" required>
						<UTextarea variant="soft" v-model="memoria.mensagem.value" />
					</UFormField>
				</div>

				<div class="flex flex-row items-end">
					<div class="pb-3 mr-5">
						<USwitch v-model="memoria.youtube.active" />
					</div>
					<div class="w-full disabled:opacity-0" :class="{ 'opacity-50': !memoria.youtube.active }">
						<UFormField label="Link do Youtube" size="xl" name="youtube">
							<UInput
								type="url"
								variant="soft"
								v-model="memoria.youtube.value"
								:disabled="!memoria.youtube.active"
								placeholder="https://www.youtube.com/watch?v="
							/>
						</UFormField>
					</div>
					<div class="whitespace-nowrap pb-3 ml-6">
						<p class="text-sm opacity-60 font-bold">+ {{ formatPrice(memoria.youtube.price!) }}</p>
					</div>
				</div>

				<!-- Audio -->
				<div class="flex flex-row items-center md:items-end">
					<div class="pb-3 mr-5">
						<USwitch v-model="memoria.audio.active" />
					</div>
					<div class="w-full flex gap-8 flex-col md:flex-row items-end">
						<div class="w-full" :class="{ 'opacity-50': !memoria.audio.active }">
							<UFormField label="Audio" size="xl" name="audio">
								<UInput type="file" accept="audio/*" @change="onAudioChange" :disabled="!memoria.audio.active" />
							</UFormField>
						</div>
						<div v-if="memoria.audio.active && memoria.audio.value" class="w-full">
							<audio class="w-full" controls :src="memoria.audio.value" />
						</div>
					</div>
					<div class="whitespace-nowrap pb-3 ml-6">
						<p class="text-sm opacity-60 font-bold">+ {{ formatPrice(memoria.audio.price!) }}</p>
					</div>
				</div>

				<div class="w-full flex justify-between items-end mt-8 mb-16">
					<div>
						<p>Total</p>
						<h4 class="text-xl text-primary-500 font-bold">{{ formatPrice(totalPrice) }}</h4>
					</div>
					<div>
						<UButton type="submit" variant="solid" size="lg" trailing-icon="i-mage-shopping-bag-fill">
							Ir para o pagamento
						</UButton>
					</div>
				</div>

				<div class="block lg:hidden absolute transform bottom-16 left-5/10 -translate-x-5/10 z-1000">
					<UButton type="button" variant="soft" size="xl" @click="visualize = !visualize">
						{{ visualize ? 'Fechar' : 'Abrir' }}
						Prévia
					</UButton>
				</div>

				<div class="hidden lg:block absolute transform top-5/10 right-8 -translate-y-5/10 z-1000">
					<UButton type="button" variant="soft" size="lg" @click="visualize = !visualize">
						{{ visualize ? 'Fechar' : 'Abrir' }}
						Prévia
					</UButton>
				</div>
			</UForm>
		</main>

		<Transition name="slide-right">
			<aside
				v-if="visualize"
				class="lg:w-6/12 lg:max-w-3xl h-screen w-full bg-primary-500 flex flex-col justify-center pt-8 pb-16 items-center gap-8 absolute top-0 left-0 lg:static px-4"
			>
				<h2 class="text-4xl text-white font-medium">Resultado</h2>

				<div id="Screen" class="bg-white lg:w-10/12 h-full lg:h-auto aspect-[9/16] rounded-2xl p-6">
					<div class="bg-primary-500 rounded-2xl h-8 flex items-center justify-center">
						<span class="text-white">url.com/site</span>
					</div>

					<Memoria
						:memoria="{
							nomeCasal: memoria.nomeCasal.value,
							mensagem: memoria.mensagem.value,
							dataInicialRelacionamento: memoria.dataInicialRelacionamento.active
								? memoria.dataInicialRelacionamento.value
								: '',
							youtube: youtubeVideoId,
						}"
						:imagens="imagens"
					/>
				</div>
			</aside>
		</Transition>
	</div>
</template>

<style>
.slide-right-enter-active,
.slide-right-leave-active {
	transition: transform 0.3s ease;
}

.slide-right-enter-from,
.slide-right-leave-to {
	transform: translateX(100%);
}

.slide-right-enter-to,
.slide-right-leave-from {
	transform: translateX(0);
}
</style>
