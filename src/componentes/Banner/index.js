import styles from "./Banner.module.css";
import circuloColorido from "assets/circulo_colorido.png";
import minhaFoto from "assets/minha_foto.png";
export default function Banner() {
  return (
    <div className={styles.banner}>
      <div className={styles.apresentacao}>
        <h1 className="titulo">
            Olá Mundo
        </h1>
        <p className="paragrafo">
            Boas vindas ao meu portfólio! Aqui você encontrará alguns dos meus projetos e informações sobre mim.
        </p>
      </div>
        <div className={styles.imagens}>
            <img src={circuloColorido} aria-hidden='true' alt="Circulo colorido" className={styles.circuloColorido} />
            <img src={minhaFoto} alt="Foto de perfil" aria-hidden='true' className={styles.minhaFoto} />        
        </div>
    </div>
  );
}
