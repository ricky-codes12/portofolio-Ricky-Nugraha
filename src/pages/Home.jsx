import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Game from "../components/Game";
import Experience from "../components/Experience";
import Education from "../components/Education";
import Certificates from "../components/Certificates";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import CVParachute from "../components/CVParachute";
import PortfolioChat from "../components/PortfolioChat";

function Home({ theme, onToggleTheme, language, onChangeLanguage }) {
  return (
    <>
      <Navbar
        theme={theme}
        onToggleTheme={onToggleTheme}
        language={language}
        onChangeLanguage={onChangeLanguage}
      />
      <main>
        <Hero language={language} />
        <Projects language={language} />
        <Game language={language} />
        <Experience language={language} />
        <Skills language={language} />
        <About language={language} />
        <Education language={language} />
        <Certificates language={language} />
        <Contact language={language} />
      </main>
      <Footer language={language} />
      <CVParachute language={language} />
      <PortfolioChat key={language} language={language} />
    </>
  );
}

export default Home;
