import { useState } from "react";


function ProfileCard() {


  const [profile, setProfile] = useState({

    name: "Nalweyiso Racheal",

    role: "Frontend React Developer",

    description:
      "Passionate about creating modern and interactive web applications."

  });



  const [message, setMessage] = useState("");

  const [submittedMessage, setSubmittedMessage] = useState("");

  const [hoverMessage, setHoverMessage] = useState(
    "Hover over our team card"
  );



  // onClick - Change profile information

  const changeProfile = () => {

    setProfile({

      name: "Namugwanya Rahmah",

      role: "React UI Developer",

      description:
      "Focused on designing clean and user-friendly interfaces."

    });

  };



  // onSubmit

  const handleSubmit = (e) => {

    e.preventDefault();

    setSubmittedMessage(message);

    setMessage("");

  };



  return (

    <div

      className="card"

      onMouseOver={() =>
        setHoverMessage(
          "Welcome to our React team project"
        )
      }

      onMouseLeave={() =>
        setHoverMessage(
          "Hover over our team card"
        )
      }

    >


      <div className="avatar">

        NR

      </div>



      <h2>{profile.name}</h2>


      <h3>{profile.role}</h3>



      <p className="description">

        {profile.description}

      </p>




      <div className="team">

        <h4>Team Members</h4>

        <p>
          Nalweyiso Racheal
        </p>

        <p>
          Namugwanya Rahmah
        </p>

      </div>





      <div className="skills">

        <span>React</span>

        <span>JavaScript</span>

        <span>HTML</span>

        <span>CSS</span>

      </div>





      <button onClick={changeProfile}>

        Change Profile

      </button>





      <hr />





      <form onSubmit={handleSubmit}>


        <h3>
          Team Message
        </h3>


        <input

          type="text"

          placeholder="Write a message..."

          value={message}

          onChange={(e)=>
            setMessage(e.target.value)
          }

        />



        <p className="preview">

          <strong>
            Live Preview:
          </strong>

          <br/>

          {message || "Start typing..."}

        </p>




        <button type="submit">

          Submit

        </button>



      </form>





      <div className="submitted">


        <h4>
          Submitted Data
        </h4>


        <p>

          {submittedMessage ||

          "No message submitted yet"}

        </p>


      </div>





      <div className="hover-box">

        {hoverMessage}

      </div>



    </div>

  );

}


export default ProfileCard;