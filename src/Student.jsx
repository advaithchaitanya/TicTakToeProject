import PropTypes from 'prop-types'; // ES6
// var PropTypes = require('prop-types'); 
function Student(props) {
  const handleClick = () => {
    alert(`Student Name: ${props.name}, Age: ${props.age}, Sassy: ${props.sassy}`);
  }
  return (
    <div className="Student" onClick={handleClick} style={{margin:"auto"}}>
      <h2 className="name">Student Name: <span>{props.name}</span></h2>
      <p className="name">Student Age: {props.age}</p>
      <p className="name">Is he sassy: {props.sassy ? "Yes" : "Bro ain't rizzler"}</p>
    </div>
  );
}
Student.propTypes = {
  name: PropTypes.string.isRequired,
  age: PropTypes.number.isRequired,
  sassy: PropTypes.bool.isRequired,
};
Student.defaultProps = {
  name: "Guest",
  age: 0,
  sassy: false,
};



export default Student;
