import React, { Component } from "react";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      person: {
        fullName: "Jon Snow",
        bio: "King in the North, protector of the realm.",
        imgSrc: "https://upload.wikimedia.org/wikipedia/en/9/9d/Jon_Snow-Kit_Harington.jpeg",
        profession: "Lord Commander",
      },
      show: false,
      timeSinceMount: 0,
    };
  }

  // Toggle show/hide profile
  toggleShow = () => {
    this.setState({ show: !this.state.show });
  };

  componentDidMount() {
    // تحديث الوقت كل ثانية
    this.interval = setInterval(() => {
      this.setState({ timeSinceMount: this.state.timeSinceMount + 1 });
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  render() {
    const { person, show, timeSinceMount } = this.state;

    return (
      <div style={{ textAlign: "center", marginTop: "30px" }}>
        <button
          onClick={this.toggleShow}
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            cursor: "pointer",
            marginBottom: "20px",
          }}
        >
          {show ? "Hide Profile" : "Show Profile"}
        </button>

        {show && (
          <div
            style={{
              border: "2px solid #333",
              width: "300px",
              margin: "auto",
              padding: "20px",
              borderRadius: "10px",
              boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
            }}
          >
            <img
              src={person.imgSrc}
              alt={person.fullName}
              style={{ width: "100%", borderRadius: "10px" }}
            />
            <h2>{person.fullName}</h2>
            <h4>{person.profession}</h4>
            <p>{person.bio}</p>
          </div>
        )}

        <p style={{ marginTop: "20px" }}>
          Time since component mounted: {timeSinceMount} seconds
        </p>
      </div>
    );
  }
}

export default App;

