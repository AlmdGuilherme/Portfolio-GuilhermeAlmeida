import { supabase } from "../Database/SupabaseClient.js"

export class ExperienceService {
    async fetchExperiences() {
        try {
            const {data, error} = await supabase.from('Experience')
            .select('id, local, name, start_date, end_date, local_image, year').order('year', {ascending: false});

            if (error) {
                console.log('Erro ao buscar experiências profissionais.');
                throw error
            }

            const formattedExperiences = data.map(experience => ({
                id: experience.id,
                nome: experience.name,
                empresa: experience.local,
                logo: experience.local_image,
                inicio: experience.start_date,
                termino: experience.end_date,
                ano: experience.year
            }));

            return formattedExperiences;
        } catch (error: any) {
            throw error
        }
    }

     async fetchExperienceById(id: number) {
        try {
            const {data, error} = await supabase.from('Experience')
            .select('*').eq('id', id).single();

            if (error) {
                console.log(error)
                throw error
            }

            const formattedExperience = {
                id: data.id,
                nome: data.name,
                descricao: data.role,
                empresa: data.local,
                logo: data.local_image,
                inicio: data.start_date,
                termino: data.end_date,

            }
        } catch (error: any) {
            throw error
        }
     }
}