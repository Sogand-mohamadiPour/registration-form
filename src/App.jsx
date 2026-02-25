import { useState } from "react";
import styles from "./form.module.css";

const RegistrationForm = () => {
  const existingUsers = ["ali", "sara", "zahra", "mohammad", "maryam"];

  // ------------- states
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [gender, setGender] = useState("");
  const [accept, setAccept] = useState(false);

  // -------------- err states
  const [usernameError, setUsernameError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [message, setMessage] = useState("");

  // ---------------- username validation
  const handleUsername = (e) => {
    const value = e.target.value;
    setUsername(value);
    setMessage("");

    if (value.length < 2) {
      setUsernameError("Username must be at least 2 characters");
      return;
    }

    const exists = existingUsers.includes(value.toLowerCase());

    if (exists) {
      setUsernameError("Username already exists");
    } else {
      setUsernameError("");
    }
  };

  // ------------- password validation
  const handlePassword = (e) => {
    const value = e.target.value;
    setPassword(value);
    setMessage("");

    if (value.length < 6) {
      setPasswordError("Password must be at least 6 characters");
      return;
    }
  };

  // --------- submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (usernameError || passwordError || !accept) {
      setMessage("Fix errors and accept terms");
      return;
    }

    if (!username || !password || !email || !gender) {
      setMessage("Please fill all fields");
      return;
    }

    setMessage("Registered Successfully ✅");
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Register</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={handleUsername}
          className={styles.input}
        />
        {usernameError && <p className={styles.error}>{usernameError}</p>}


        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={handlePassword}
          className={styles.input}
        />
        {passwordError && <p className={styles.error}>{passwordError}</p>}


        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setMessage("");
          }}
          className={styles.input}
        />


        <div className={styles.radioGroup}>
          <label>
            <input
              type="radio"
              value="male"
              checked={gender === "male"}
              onChange={(e) => setGender(e.target.value)}
            />
            Male
          </label>

          <label>
            <input
              type="radio"
              value="female"
              checked={gender === "female"}
              onChange={(e) => setGender(e.target.value)}
            />
            Female
          </label>
        </div>


        <div className={styles.checkboxGroup}>
          <label>
            <input
              type="checkbox"
              checked={accept}
              onChange={(e) => setAccept(e.target.checked)}
            />
            Accept Terms
          </label>
        </div>


        <button type="submit" className={styles.button}>
          Register
        </button>


        {message && (
          <p
            className={
              message.includes("Successfully") ? styles.success : styles.error
            }
          >
            {message}
          </p>
        )}
      </form>
    </div>
  );
};

export default RegistrationForm;
