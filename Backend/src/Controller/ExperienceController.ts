import type { FastifyReply, FastifyRequest } from "fastify";
import { ExperienceService } from "../Service/ExperienceService.js";

export class ExperienceController {
    private experienceService: ExperienceService;

    constructor() {
        this.experienceService = new ExperienceService();
    }

    async FetchExperiences(request: FastifyRequest, reply: FastifyReply) {
        try {
            const experiences = await this.experienceService.fetchExperiences();
            return reply.status(200).send(experiences)
        } catch (error: any) {
            return reply.status(500).send({
                message: error.message || "Erro ao buscar experiências profissionais."
            })
        }
    }

    async FetchExperienceById(request: FastifyRequest, reply: FastifyReply) {
        try {
            const {id} = request.params as {id: number}

            if (isNaN(Number(id))) return reply.status(400).send({message: "ID inválido"});
            const experience =  await this.experienceService.fetchExperienceById(id);
        } catch (error: any) {
            return reply.status(404).send({message: "Experiência não encontrada!"})
        }
    }
}