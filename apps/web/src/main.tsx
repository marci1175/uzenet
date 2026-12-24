import React, { useState } from "react";
import "./main.css";
import GlobalLogo from "./assets/global-logo.svg?react";
import GithubLogo from "./assets/github-favicon.svg?react";
import GoogleLogo from "./assets/google-favicon.svg?react";
import BackArrow from "./assets/back-arrow.svg?react";
import { UiState } from "./ui.tsx";

function main() {
  let main_state = useState(UiState.Title);

  function renderContent(): React.JSX.Element {
    switch (main_state[0]) {
      case UiState.Login: {
        return <div></div>;
      }
      case UiState.Register: {
        return (
          <div className="flex flex-col gap-4">
            <div id="register-title" className="grid grid-cols-3">
              <button
                className="button"
                onClick={() => {
                  main_state[1](UiState.Title);
                }}
              >
                <BackArrow />
              </button>
              <h1 id="title-text" className="text-3xl">
                <p>Uzenet</p>
              </h1>
            </div>
            <div className="flex justify-between w-full gap-4">
              <div id="information-fields" className="flex flex-col gap-2">
                <input
                  className="information-field"
                  name="username"
                  id=""
                  placeholder="username"
                ></input>
                <input
                  className="information-field"
                  type="password"
                  placeholder="password"
                  id=""
                ></input>
                <div
                  id="alternative-login-modes"
                  className="flex flex-col text-xs gap-3"
                >
                  <button className="oauth-button">
                    <p>Continue with Google</p>
                    <GoogleLogo className="oauth-logo" />
                  </button>
                  <button className="oauth-button">
                    <p>Continue with Github</p>
                    <GithubLogo className="oauth-logo" />
                  </button>
                </div>
              </div>
              <div
                id="login-actions"
                className="flex flex-col justify-center w-full self-stretch"
              >
                <button className="action-button">Login</button>
                <button className="text-xs">reset password?</button>
              </div>
            </div>
          </div>
        );
      }
      case UiState.Title: {
        return (
          <div>
            <h1 id="title" className="text-4xl mb-4">
              Uzenet
            </h1>
            <div id="title-actions" className="flex gap-4">
              <button
                onClick={() => {
                  main_state[1](UiState.Login);
                }}
                className="button text-green-300"
              >
                Login
              </button>
              <button
                onClick={() => {
                  main_state[1](UiState.Register);
                }}
                className="button"
              >
                Register
              </button>
            </div>
          </div>
        );
      }
    }
  }

  return (
    <>
      <div id="page">
        <div
          key={main_state[0]}
          id="title-card"
          className="animate-fade-in border border-gray-800"
        >
          {renderContent()}
        </div>
        <div id="locale-selector">
          <GlobalLogo id="locale-logo" width={16} height={16} />
        </div>
      </div>
    </>
  );
}

export default main;
