import reactCoreImg from "../assets/react-core-concepts.png"
const reactDescriptions = ['Fundamental','Crucial',"Core"]

const getRandomNumber = (max) => {
      return Math.floor(Math.random()* (max+1))
}

function Header (){
  // console.log(getRandomNumber(2));

  const description = reactDescriptions[getRandomNumber(2)]
  
  return ( <header>
    <img src={reactCoreImg} alt="Stylized atom" />
    <h1>React Essentials</h1>
    <p>
      {description} React concepts you will need for almost any app you are
      going to build!
    </p>
  </header>)
}

export default Header