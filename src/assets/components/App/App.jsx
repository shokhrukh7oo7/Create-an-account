import banner from "../../images/banner.jpg";
import google from "../../images/google.svg";
import apple from "../../images/apple.svg";

import "./App.css";

function App() {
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
                <input type="text" className="form-control" placeholder="First Name" />
                <input type="text" className="form-control" placeholder="Last Name" />
              </div>
              <div className="second-form-wrapper">
                <input type="email" name="email" className="form-control" placeholder="Email" autoComplete="Email" />
                <input
                  type="password"
                  name="new-password"
                  className="form-control"
                  placeholder="Enter your password"
                  autoComplete="new-password"
                />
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
