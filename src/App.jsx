import { useState } from 'react'
import heroImg1 from './assets/anthony.avif'
import heroImg2 from './assets/champions.avif'
import heroImg from './assets/hero.avif'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <header>
        <h1>BIENVENIDO CULER</h1>
        <p>En este sitio web encontrarás todo lo que necesitas acerca de como convertirte en un culer premium</p>
      </header>
      <main>
        <section className="seccion-1">
          <h2>Ultimas novedades</h2>
          <article className="noticias">
            <h3>Anthony Gordon, primer fichaje del FC Barcelona</h3>
            <div>
              <img src={heroImg1} alt="Anthony Gordon" className="hero-image" />
              <div className="noticia-texto">
                <p>El Barcelona ha cerrado el fichaje de Anthony Gordon por 70 millones más variables. El internacional inglés procedente del Newcastle, destaca por su polivalencia, ya que puede jugar tanto de extremo como de delantero centro. ¿Crees que es un buen refuerzo para el Barça de Hansi Flick?</p>
                <a href="https://www.fcbarcelona.es/es/futbol/primer-equipo/noticias/3663809/anthony-gordon-primer-fichaje-del-fc-barcelona" target="_blank" rel="noopener noreferrer">Leer más</a>
              </div>
            </div>

          </article>

          <article className="noticias">
            <h3>El Barcelona Femení se proclama campeón de La Liga</h3>
            <div>
              <div className="noticia-texto">
                <p>El Barcelona se impuso por 4-0 al OL Lyon en la final de la UEFA Women's Champions League 2026, disputada el sábado 23 de mayo en el Ullevaal Stadion de Oslo. Se trata del cuarto título del Barcelona tras los conseguidos en las temporadas 2020/21, 2022/23 y 2023/24. El equipo disputaba su sexta final consecutiva, algo sin precedentes, y la séptima en ocho años, además de ser la cuarta contra el OL, que se impuso en las temporada s 2018/19 y 2021/22 antes de las victorias del Barcelona en 2023/24 y ahora en 2025/26. El marcador de 4-0 igualó el resultado del Barcelona contra el Chelsea en la final de 2021.</p>
                <a href="https://es.uefa.com/womenschampionsleague/news/02a5-2089d1194403-5a9548f28454-1000--campeon-de-la-women-s-champions-league-conoce-al-barcelona/" target="_blank" rel="noopener noreferrer">Leer más</a>
              </div>
              <img src={heroImg2} alt="Celebración del título de La Liga" className="hero-image" />
            </div>

          </article>
        </section>
      </main>
    </>
  )
}

export default App
