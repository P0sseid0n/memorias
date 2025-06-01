<script setup lang="ts">
import services from '~/services'

import { onMounted, onUnmounted, reactive } from 'vue'

const memoria = ref({
	nomeCasal: '',
	mensagem: '',
	imgList: [],
})

function getMemoria(id: string) {
	console.log(id)
	services.memorias
		.getBydId(id)
		.then(response => {
			console.log(response)
			memoria.value = response as any
		})
		.catch(error => {
			console.log(error)
		})
}
const route = useRoute()

onMounted(() => {
	if (route.params.id) {
		getMemoria(route.params.id as string)
	}
})
</script>

<template>
	<div class="flex flex-col items-center">
		<div class="w-full max-w-3xl">
			<Memoria :memoria="{ nomeCasal: memoria.nomeCasal, mensagem: memoria.mensagem }" :imagens="memoria.imgList" />
		</div>
	</div>
</template>

<style></style>
