export class ExperienceService {
    baseUrl = "https://portfolio-backend-omega-woad.vercel.app"

    async fetchExperiences() {
        try {
            const response = await fetch(`${this.baseUrl}/professional-experience`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            const data = await response.json()
            if(!response.ok) throw new Error(data.message || "Ocorreu um erro ao buscar as experiências profissionais");
            return data
        } catch (error) {
            console.error("Erro ao buscar experiências:", error)
            throw error
        }
    }
}