export default function AuthModal() {
  return (
    <div id={"auth-modal"} className={"auth-modal"} role={"dialog"} aria-modal={"true"} aria-labelledby={"auth-title"} aria-hidden={"true"} hidden>
      <div className={"auth-modal-content"}>
        <button type={"button"} id={"close-auth"} className={"close-auth"} aria-label={"Close authentication window"}>
          {" × "}
        </button>
        <h2 id={"auth-title"}>
          {"Welcome to E-Arth"}
        </h2>
        <p id={"auth-description"}>
          {" Log in to share your thoughts on artworks. "}
        </p>
        <form id={"auth-form"}>
          <div id={"username-group"} hidden>
            <label htmlFor={"auth-username"}>
              {"Username"}
            </label>
            <input type={"text"} id={"auth-username"} name={"username"} autoComplete={"username"} minLength={"3"} />
          </div>
          <div>
            <label htmlFor={"auth-email"}>
              {"Email"}
            </label>
            <input type={"email"} id={"auth-email"} name={"email"} autoComplete={"email"} required />
          </div>
          <div>
            <label htmlFor={"auth-password"}>
              {"Password"}
            </label>
            <input type={"password"} id={"auth-password"} name={"password"} autoComplete={"current-password"} minLength={"8"} required />
          </div>
          <div id={"otp-group"} hidden>
            <label htmlFor={"auth-otp"}>
              {"Email Verification Code"}
            </label>
            <input type={"text"} id={"auth-otp"} name={"otp"} placeholder={"Enter 6-digit OTP"} maxLength={"6"} inputMode={"numeric"} autoComplete={"one-time-code"} />
            <button type={"button"} id={"verify-otp-btn"}>
              {" Verify Email "}
            </button>
            <button type={"button"} id={"resend-otp-btn"}>
              {" Resend OTP "}
            </button>
          </div>
          <label className="remember">
            <input type="checkbox" id="auth-remember" /> Remember me
          </label>
          <p id={"auth-message"} role={"status"} aria-live={"polite"} />
          <button type={"submit"} id={"auth-submit"}>
            {" Login "}
          </button>
        </form>
        <p className={"auth-switch"}>
          <span id={"auth-switch-text"}>
            {" Don't have an account? "}
          </span>
          <button type={"button"} id={"auth-switch-btn"}>
            {" Sign Up "}
          </button>
        </p>
      </div>
    </div>
  );
}
