import Buttons from "/src/components/Buttons.jsx"
import About from "/src/components/About.jsx"
import Interests from "/src/components/Interests.jsx"
import musabImg from '/src/images/musab.png';

export default function Main() {
    return (
        <main>
            <img src={musabImg} alt="Musab" className="picture"/>
            <h2 className="name">Musab Sagri</h2>
            <p className="occupation">Frontend Developer</p>
            <small><a target="_blank" href="https://github.com/MusabXD">Github.com/MusabXD</a></small>
            <br />
            <Buttons />
            <div className="details">
                <About />
                <Interests />
            </div>
        </main>
    )
}