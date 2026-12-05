import { useEffect, useReducer } from "react"
import { ExperienceService } from '../../Services/ExperienceService'
import styles from './styles.module.css'
import ExperienceCard from "../Experience-Card"

const initalState = {
    loading: true,
    experience: [],
    error: null
}

const ACTIONS = {
    START: 'start',
    SUCCESS: 'success',
    ERROR: 'error'
}

function reducer(state, action) {
    switch (action.type) {
        case ACTIONS.START:
            return { ...state, loading: true }
        case ACTIONS.SUCCESS:
            return { ...state, loading: false, experience: action.payload }
        case ACTIONS.ERROR:
            return { ...state, loading: false, error: action.payload }
        default:
            return state
    }
}

export default function ExperienceList() {
    const [state, dispatch] = useReducer(reducer, initalState)

    const loadExperiences = async () => {
        try {
            const experienceService = new ExperienceService();
            const response = await experienceService.fetchExperiences();
            dispatch({ type: ACTIONS.SUCCESS, payload: response })
        } catch (error) {
            dispatch({ type: ACTIONS.ERROR, payload: error.message })
        }
    }

    useEffect(() => {
        loadExperiences()
    }, [])

    let experienceByYear;
    if (state?.experience) {
        experienceByYear = {}
        state.experience.forEach((exp) => {
            experienceByYear[exp.ano] ??= []
            experienceByYear[exp.ano].push(exp)
        })
    }

    return (
        <div className={styles["experience-list"]}>
            {experienceByYear && (
                <>
                    {Object.entries(experienceByYear).map(([year, items]) => (
                        <div className={styles["year-card"]}>
                            <h2 className={styles["experience-year"]}>
                                {year}
                            </h2>
                            <div className={styles["experiences"]}>
                                {items.map((exp, index) => (
                                    <ExperienceCard  
                                        key={index}
                                        name={exp.nome}
                                        start_month={exp.inicio}
                                        end_month={exp.termino}
                                        image={exp.logo}
                                    />
                                ))}
                            </div>
                        </div>
                    ))}
                </>
            )}
        </div>
    )
}