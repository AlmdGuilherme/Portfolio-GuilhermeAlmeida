import { act, useEffect, useReducer, useState } from 'react';
import { ProjectService } from '../../Services/ProjectService'
import styles from './styles.module.css';
import ProjectCard from '../Project-Card';
import ProjectPanel from '../Project-Panel';

const initalState = {
  loading: true,
  projects: [],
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
      return { ...state, loading: false, projects: action.payload }
    case ACTIONS.ERROR:
      return { ...state, loading: false, error: action.payload }
    default:
      return state
  }
}

export default function ProjectsCarousel() {
  const [state, dispatch] = useReducer(reducer, initalState)
  const [activeIndex, setActiveIndex] = useState(0)

  const loadProjects = async () => {
    dispatch({ type: ACTIONS.START })
    try {
      const projectService = new ProjectService();
      const response = await projectService.fetchProjects();
      dispatch({ type: ACTIONS.SUCCESS, payload: response })
    } catch (error) {
      dispatch({ type: ACTIONS.ERROR, payload: error.message })
    }
  }

  useEffect(() => {
    loadProjects()
  }, [])

  return (
    <>
      <div className={styles["project-carousel"]}>
        <div className={styles["left-wrapper"]}>
          {state.loading ? (
            <>
            {/* <ProjectCard/> */}
            </>
          ) : (
            <ProjectCard
              id={state?.projects[activeIndex]["id"]}
              name={state?.projects[activeIndex]["nome"]}
              description={state?.projects[activeIndex]["descricao"]}
              year={state?.projects[activeIndex]["ano"]}
              situation={state?.projects[activeIndex]["situacao"]}
              team={state?.projects[activeIndex]["time"]}
              role={state?.projects[activeIndex]["funcao"]}
              link={state?.projects[activeIndex]["link"]}
              index={String(activeIndex + 1).padStart(2, "0")}
              techs={state?.projects[activeIndex]["stack"]}
            />
          )}
        </div>
        <div className={styles["right-wrapper"]}>
          <div className={styles["project-list"]}>
            {state?.projects && state?.projects.map((proj, index) => (
              <>
                <div 
                  className={`${styles["card-list"]} ${activeIndex === index && styles['active-card']}`}
                  onClick={() => setActiveIndex(index)}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>
                    {proj["nome"]}
                  </p>
                </div>
              </>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
