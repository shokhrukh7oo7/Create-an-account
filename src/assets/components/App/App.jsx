// components
import Input from "../Input/Input";
import PasswordInput from "../PasswordInput/PasswordInput";

// hooks
import useInputValidation from "../../hooks/useInputValidation";
import usePasswordStrength from "../../hooks/usePasswordStrength";

// images
import banner from "../../images/banner.jpg";
import google from "../../images/google.svg";
import apple from "../../images/apple.svg";

// css
import "./App.css";

// validation rules
const validateName = (value) => {
  return value.trim() !== "" && !/\d/.test(value);
};
const validateEmail = (value) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
};
const validatePassword = (value) => {
  return value.length >= 12;
};

function App() {
  const firstname = useInputValidation("", validateName, "Name cannot contain numbers");
  const lastname = useInputValidation("", validateName, "Name cannot contain numbers");
  const email = useInputValidation("", validateEmail, "Please enter a valid email address");
  const password = useInputValidation("", validatePassword, "Password must be at least 12 characters");
  const passwordStrength = usePasswordStrength(password.value);

  return (
    <div className="container">
      <div className="create-account-wrapper">
        <div className="create-account-image-wrapper">
          <img src={banner} alt="image" />
        </div>

        <div className="create-account-form-wrapper">
          <div className="create-account-form-header">
            <h1>Create an account</h1>
            <p>
              Already have an account
              <a href="../../pages/Login.jsx">Log in</a>
            </p>
          </div>

          <div className="create-account-form">
            <form className="form-wrapper">
              <div className="first-form-wrapper">
                <Input
                  type="text"
                  name="firstname"
                  placeholder="First Name"
                  value={firstname.value}
                  onChange={firstname.onChange}
                  error={firstname.error}
                />
                <Input
                  type="text"
                  name="lastname"
                  placeholder="Last Name"
                  value={lastname.value}
                  onChange={lastname.onChange}
                  error={lastname.error}
                />
              </div>
              <div className="second-form-wrapper">
                <Input
                  type="email"
                  name="email"
                  placeholder="Email"
                  autoComplete="Email"
                  value={email.value}
                  onChange={email.onChange}
                  error={email.error}
                />
                <PasswordInput
                  name="password"
                  placeholder="Enter your password"
                  autoComplete="new-password"
                  value={password.value}
                  onChange={password.onChange}
                  error={password.error}
                />

                <div className="password-strength">
                  <div className="password-strength-header">
                    <span>Password strength</span>
                    <span className={`strength-${passwordStrength.strength}`}>{passwordStrength.strength}</span>
                  </div>

                  <div className="strength-progress">
                    <div
                      className={`strength-progress-bar strength-${passwordStrength.strength}`}
                      style={{
                        width: `${passwordStrength.percentage}%`,
                      }}
                    />
                  </div>

                  <ul className="password-checks">
                    <li>
                      {passwordStrength.checks.hasMinLength ? "✓" : "○"}
                      At least 12 characters
                    </li>

                    <li>
                      {passwordStrength.checks.hasNumber ? "✓" : "○"}
                      Number
                    </li>

                    <li>
                      {passwordStrength.checks.hasSpecialChar ? "✓" : "○"}
                      Special character
                    </li>
                  </ul>
                </div>
              </div>

              <div className="third-form-wrapper">
                <input type="checkbox" id="terms" className="form-control" />
                <p>
                  <label htmlFor="terms">
                    I agree to the <a href="#">term & conditions</a>
                  </label>
                </p>
              </div>

              <button type="submit">Create account</button>
            </form>
          </div>

          <div className="for-browser">
            <p className="or-register-with">Or register with</p>
            <div className="items">
              <a href="#">
                <img src={google} alt="image" />
                Google
              </a>
              <a href="#">
                <img src={apple} alt="image" />
                Apple
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
