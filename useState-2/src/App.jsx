import { useState } from 'react'
import './App.css'

export default function App() {
 
  const CLASSES = [
    { nome: "Mago", emoji: "🧙‍♂️"},
    { nome: "Guerreiro", emoji: "⚔️"},
    { nome: "Arqueiro", emoji: "🏹"},
    { nome: "Curandeiro", emoji: "➕"},
  ];

  const [nome, setNome] = useState(""); //Texto
  const [hp, setHp] = useState(100); //Número
  const [vivo, setVivo] = useState(true); //Boolean
  const [classe, setClasse] = useState(CLASSES[0]); //Objeto

  const recebeDano = () => {
    const novoHp = Math.max(0, hp-10);
    setHp(novoHp);
    setVivo(novoHp > 0);
  }

  const curar = () => {
    setHp(100);
    setVivo(true);
  }

  const pct = hp/100;
  const corBarra = pct > 0.5 ? "#5DCAA5" : pct > 0.25 ? "#EF9F27" : "#E24B4A";

  return (
    <>

    </>
  )
}
