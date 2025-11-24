import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { Carousel } from "./components/ui/Carousel";
import { Card } from "./components/ui/Card";
import '@/styles/ui.css'

export function Home(){
    return(
        <div>
            <Navbar/>
                <section id="home" className="container" style={{paddingTop:16}}>
                    <h2>componentes y demos listos</h2>
                    <p>Navar , Footer , Logo , Favicon , Video , Formulario , Cards , Redes , Tablas , Carrusel + Variables/Decisiones/Ciclos/Aritmetica</p>
                </section>

                <section id="carousel" className="container" style={{paddingTop: 16}}>
                    <h2>Carousel</h2>
                    <Carousel slides={[
                        {id:'s1' , content: <strong>Slide 1 - Hola 🖐️ </strong>},
                        {id:'s2' , content: <strong>Slide 2 - React + TS </strong>},
                        {id:'s3' , content: <strong>Slide 3 - componentizado </strong>},
                    ]}/>
                </section>

                <section id="card" className="container" style={{paddingTop:16}}>
                    <h2>Card</h2>
                    <div className="cards">
                        <Card title="Rendimiento" description="Vite + HRM + DX rapida" cta="Ver mas"/>
                        <Card title="tipado fuerte" description="typescript estricto para menos bugs" cta="Ver mas"/>
                        <Card title="Ui limpia" description="componentes reutilizables y accesibles" cta="Ver mas"/>
                    </div>
                </section>

                <Footer/>
        </div>
    )
}