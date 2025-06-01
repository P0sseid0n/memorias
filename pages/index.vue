<script setup lang="ts">
const step = ref(1)

function backStep() {
	if (step.value > 1) step.value--
	else step.value = 3
}

let stepInterval: NodeJS.Timeout

function nextStep() {
	clearInterval(stepInterval)

	if (step.value < 3) step.value++
	else step.value = 1

	stepInterval = setTimeout(nextStep, 5000)
}

onMounted(() => {
	stepInterval = setTimeout(nextStep, 5000)
})
</script>

<template>
	<div class="w-full">
		<header class="py-8 flex flex-row justify-center gap-4 text-primary-500 select-none">
			<span>
				<UIcon name="i-mage-heart-square-fill" class="size-12" />
			</span>
			<h1 class="font-bold text-4xl pt-1">Memorias</h1>
		</header>
		<section class="flex justify-center items-center py-[6vw] px-6 relative overflow-hidden">
			<div class="max-w-3xl min-h-160 flex flex-col justify-center items-center z-100">
				<h1 class="text-5xl sm:text-6xl font-bold text-center">
					Guarde na <b class="text-primary-500">memoria</b> a sua pessoa favorita
				</h1>
				<p class="text-lg text-center mt-8 mb-16 tracking-tight">
					Salve suas melhores lembranças e momentos inesquecíveis com quem você mais ama – transforme cada instante em uma memória
					preciosa.
				</p>
				<UButton size="xl" to="/create">Criar Memória</UButton>
			</div>
			<HeartsAnimation animation="growHearts" />
		</section>
		<section class="bg-primary-500 w-full text-white px-6 py-24">
			<div class="max-w-6xl flex justify-between items-center mx-auto md:gap-16">
				<div @click="backStep" class="py-8 cursor-pointer">
					<UIcon name="i-mage-chevron-left" size="64" />
				</div>
				<div class="flex-1 flex flex-col lg:flex-row gap-x-24 gap-y-16">
					<div class="flex-1 flex flex-col justify-center items-center relative overflow-hidden">
						<h2 class="text-3xl font-bold text-center mb-16">Como funciona?</h2>

						<h3 class="text-2xl text-center mb-8">
							<template v-if="step === 1">Criação</template>
							<template v-if="step === 2">Pagamento</template>
							<template v-if="step === 3">Pronto</template>
						</h3>

						<div class="flex flex-row gap-2 w-full max-w-64">
							<div
								class="w-4/12 h-1 rounded bg-white transition-opacity duration-500 ease-in-out"
								:class="{ 'opacity-100': step === 1, 'opacity-50': step !== 1 }"
							></div>
							<div
								class="w-4/12 h-1 rounded bg-white transition-opacity duration-500 ease-in-out"
								:class="{ 'opacity-100': step === 2, 'opacity-50': step !== 2 }"
							></div>
							<div
								class="w-4/12 h-1 rounded bg-white transition-opacity duration-500 ease-in-out"
								:class="{ 'opacity-100': step === 3, 'opacity-50': step !== 3 }"
							></div>
						</div>

						<p class="mt-24 max-w-128 text-center text-lg">
							<template v-if="step === 1">
								Em poucos cliques, personalize seu site com fotos, vídeos e áudios favoritos. É simples, rápido e totalmente
								único.
							</template>
							<template v-if="step === 2">
								Confirme sua criação com um pagamento seguro e instantâneo. Seu site é ativado em instantes, sem complicação.
							</template>
							<template v-if="step === 3">
								Seu site está no ar! Reviva e compartilhe suas melhores lembranças com quem você mais ama – rápido e fácil.
							</template>
						</p>
					</div>
					<div class="flex-1">
						<div class="bg-white rounded-2xl w-full aspect-[9/16] mx-auto"></div>
						<!-- Imagem da etapa -->
					</div>
				</div>
				<div @click="nextStep" class="py-8 cursor-pointer">
					<UIcon name="i-mage-chevron-right" size="64" />
				</div>
			</div>
		</section>
		<footer class="bg-primary-500 border-t border-primary-400 text-white py-8">
			<p class="text-center">© 2025 Todos os Direitos Reservados.</p>
		</footer>
	</div>
</template>
