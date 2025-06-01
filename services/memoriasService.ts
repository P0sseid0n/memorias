export default {
	create(memoria: { [key: string]: string }, cliente: { [key: string]: string }, imagens: File[]) {
		const body = new FormData()

		body.append('memoria', JSON.stringify(memoria))
		body.append('cliente', JSON.stringify(cliente))

		imagens.forEach(imagem => {
			body.append('imagem', imagem)
		})

		return useApi<string>('/memorias', {
			method: 'POST',
			body,
		})
	},

	getBydId(id: string) {
		return useApi(`/memorias/${id}`)
	},
}
