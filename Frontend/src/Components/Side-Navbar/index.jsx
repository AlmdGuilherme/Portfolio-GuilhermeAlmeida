import styles from './styles.module.css'

export default function SideNavbar() {
  return (
    <>
      <nav className={`${styles["side-navbar"]}`}>
        <ul>
          <a href='#about-me'>
            <span className={`font-[PramukhRounded-Regular]`}>
              01 - Sobre mim
            </span>
          </a>
          <a href='#projects'>
            <span className={`font-[PramukhRounded-Regular]`}>
              02 - Projetos
            </span>
          </a>
          {/* <a href='#certification'>
            <span className={`font-[PramukhRounded-Regular]`}>
              03 - Certificados
            </span>
          </a>
          <a href='#experience'>
            <span className={`font-[PramukhRounded-Regular]`}>
              04 - Experiência
            </span>
          </a> */}
        </ul>
      </nav>
    </>
  )
}