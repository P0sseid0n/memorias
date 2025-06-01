<script setup lang="ts">
import type { Memoria } from '~/types/Memoria'

import dayjs from 'dayjs'

const props = defineProps<{
	memoria: Partial<Memoria>
	imagens: File[]
}>()

const distanceTime = reactive({
	days: 0,
	hours: 0,
	minutes: 0,
	seconds: 0,
})

const getImagemUrl = (imagem: File) => URL.createObjectURL(imagem)

function countTimeDistanceTime() {
	const dataInicial = dayjs(props.memoria.dataInicialRelacionamento)
	const dataAtual = dayjs()
	const diff = dataAtual.diff(dataInicial, 'second')
	distanceTime.days = Math.floor(diff / (60 * 60 * 24))
	distanceTime.hours = Math.floor((diff % (60 * 60 * 24)) / (60 * 60))
	distanceTime.minutes = Math.floor((diff % (60 * 60)) / 60)
	distanceTime.seconds = Math.floor(diff % 60)
}

let distanceTimeInterval: NodeJS.Timeout
watch(
	() => props.memoria.dataInicialRelacionamento,
	newValue => {
		if (newValue) {
			countTimeDistanceTime()
			distanceTimeInterval = setInterval(countTimeDistanceTime, 1000)
		} else {
			distanceTime.days = 0
			distanceTime.hours = 0
			distanceTime.minutes = 0
			distanceTime.seconds = 0
			clearInterval(distanceTimeInterval)
		}
	},
	{ immediate: true }
)
</script>

<template>
	<main class="mt-12 flex flex-col items-center @container w-full">
		<header class="grid grid-cols-1 justify-items-center @min-xl:grid-cols-2 w-full">
			<img
				:src="imagens.length > 0 ? getImagemUrl(imagens[0]) : '/img/default-image.jpg'"
				alt="Imagem"
				class="w-6/10 aspect-square object-cover rounded-xl grid-row-1 @min-xl:col-span-1 @min-xl:row-span-2 @min-xl:w-8/10"
			/>
			<h3 class="text-xl font-medium mt-10">
				{{ props.memoria.nomeCasal || 'Titulo da memoria' }}
			</h3>
			<p class="mt-5">{{ props.memoria.mensagem || 'Mensagem da memoria' }}</p>
			<div v-if="props.memoria.dataInicialRelacionamento" class="mt-5 flex flex-row items-center justify-center">
				<div>
					<p>Dias</p>
					<p>{{ distanceTime.days }}</p>
				</div>
				<p>:</p>
				<div>
					<p>Horas</p>
					<p>{{ distanceTime.hours }}</p>
				</div>
				<div>
					<p>:</p>
				</div>
				<div>
					<p>Minutos</p>
					<p>{{ distanceTime.minutes }}</p>
				</div>
				<div>
					<p>:</p>
				</div>
				<div>
					<p>Segundos</p>
					<p>{{ distanceTime.seconds }}</p>
				</div>
			</div>
		</header>

		<iframe
			v-if="props.memoria.youtube"
			class="mt-12 w-6/10 aspect-video rounded-xl"
			:src="`https://www.youtube-nocookie.com/embed/${props.memoria.youtube}`"
			title="YouTube video player"
			frameborder="0"
			allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
			referrerpolicy="strict-origin-when-cross-origin"
		></iframe>
	</main>
</template>

<style scoped></style>
