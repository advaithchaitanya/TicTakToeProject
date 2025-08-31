import profilePic from './assets/profile.png'
function Card() {
    return (
      <div className="card" style={{margin:"auto"}}>
          <img src={profilePic} alt="profile pic"></img>
          <h2>Chaitanya</h2>
          <p>Stop Watch and Infinite Tictac toe</p>
      </div>
      
    );
  }
  export default Card;