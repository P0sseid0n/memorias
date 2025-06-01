<script setup lang="ts">
const props = defineProps<{
	animation: 'growHearts' | 'bottomHearts'
}>()

const hearts = ref<{ id: number; left: string; top: string | null }[]>([])
let idCounter = 0

function getRandomPosition() {
	return Math.random() * 100
}

function createHeart() {
	const id = idCounter++
	const left = getRandomPosition() + '%'
	const top = props.animation === 'bottomHearts' ? null : getRandomPosition() + '%'

	hearts.value.push({ id, left, top })
}

function deleteHeart(id: number) {
	hearts.value = hearts.value.filter(heart => heart.id !== id)
}

let intervalId: NodeJS.Timeout
onMounted(() => {
	intervalId = setInterval(createHeart, 200)
})
onUnmounted(() => {
	clearInterval(intervalId)
})
</script>

<template>
	<div class="absolute w-full h-full">
		<UIcon
			v-for="heart in hearts"
			:key="heart.id"
			name="i-mage-heart-fill"
			class="text-primary-500 absolute bottom-[-48px]"
			:class="props.animation"
			:style="{ left: heart.left, top: heart.top }"
			@animationend="() => deleteHeart(heart.id)"
		/>
	</div>
</template>

<style>
@keyframes GrowHearts {
	from {
		width: 1rem;
		height: 1rem;
		opacity: 0.5;
	}
	to {
		width: 3rem;
		height: 3rem;
		opacity: 0;
	}
}

@keyframes BottomHearts {
	from {
		transform: translateY(0);
		opacity: 1;
	}

	to {
		transform: translateY(-300%);
		opacity: 0;
	}
}

.growHearts {
	position: absolute;
	animation: GrowHearts 1.5s ease-in forwards;
}

.bottomHearts {
	position: absolute;
	animation: BottomHearts 2s ease-in forwards;
	width: 2rem;
	height: 2rem;
}
</style>
