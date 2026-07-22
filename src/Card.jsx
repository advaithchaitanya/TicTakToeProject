import profilePic from './assets/profile.png'
function Card() {
    return (
      <div className="card" style={{margin:"16px auto 32px"}}>
          <img style={{aspectRatio:"16:9"}} src={profilePic} alt="profile pic"></img>
          <h2>Chaitanya</h2>
          <p>Stop Watch and Infinite Tictac toe</p>

      </div>
      
    );
  }
  export default Card;