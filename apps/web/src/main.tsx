import React, { useState } from "react";
import "./main.css";
import GlobalLogo from "./assets/global-logo.svg?react";
import GithubLogo from "./assets/github-favicon.svg?react";
import GoogleLogo from "./assets/google-favicon.svg?react";
import EnFlag from "./assets/flags/en_us.svg?react";
import HuFlag from "./assets/flags/hu.svg?react";
import BackArrow from "./assets/back-arrow.svg?react";
import { UiState } from "./ui.tsx";
import { useTranslation } from "react-i18next";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import i18n from "./i18n.ts";
import { HttpClient } from "./api/client.ts";
import { accountApi } from "./api/user-management.ts";
import { type UserIdentification } from "common";

const httpClient = new HttpClient(import.meta.env.VITE_API_URL);
const clientApi = new accountApi(httpClient);

function main() {
  const main_state = useState(UiState.Title);
  const { t } = useTranslation();
  const [userIdentification, setUserIdentification] = useState<UserIdentification>({
    username: "",
    password: ""
  });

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
                <p>{t("title.name")}</p>
              </h1>
            </div>
            <div className="flex justify-between w-full gap-4">
              <div id="information-fields" className="flex flex-col gap-2">
                <input
                  onChange={ (input) => { setUserIdentification(prev => ({
                    ...prev,
                    username: input.target.value
                  })) } }
                  className="information-field"
                  name="username"
                  id=""
                  placeholder={t("register.username")}
                ></input>
                <input
                  onChange={ (input) => { setUserIdentification(prev => ({
                    ...prev,
                    password: input.target.value
                  })) } }
                  className="information-field"
                  type="password"
                  id=""
                  placeholder={t("register.password")}
                ></input>
                <div
                  id="alternative-login-modes"
                  className="flex flex-col text-xs gap-3"
                >
                  <button className="oauth-button">
                    <p>{t("register.continue_google")}</p>
                    <GoogleLogo className="oauth-logo" />
                  </button>
                  <button className="oauth-button">
                    <p>{t("register.continue_github")}</p>
                    <GithubLogo id="github-logo" className="oauth-logo" />
                  </button>
                </div>
              </div>
              <div
                id="login-actions"
                className="flex flex-col justify-center w-full self-stretch"
              >
                <button onClick={async () => {
                  let response = await clientApi.register(userIdentification);
                  console.log(response.status);
                }} className="action-button">{t("title.register")}</button>
                <button className="text-xs">{t("register.forgot_passw")}</button>
              </div>
            </div>
          </div>
        );
      }
      case UiState.Title: {
        return (
          <div>
            <h1 id="title" className="text-center text-4xl mb-4">
              {t("title.name")}
            </h1>
            <div id="title-actions" className="flex gap-4">
              <button
                onClick={() => {
                  main_state[1](UiState.Login);
                }}
                className="button text-green-300"
              >
                {t("title.login")}
              </button>
              <button
                onClick={() => {
                  main_state[1](UiState.Register);
                }}
                className="button"
              >
                {t("title.register")}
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
          <Menu>
            <MenuButton>
              <GlobalLogo id="locale-logo" width={16} height={16} />
            </MenuButton>
            <MenuItems anchor="top" className="outline-none">
              <div className="flex gap-2 bg-[var(--bg-card)] p-1 rounded border-[var(--border)] border-1 mb-2 cursor-pointer">
                <MenuItem>
                  <EnFlag onClick={() => i18n.changeLanguage("en")} width={20} height={20} />
                </MenuItem>
                <MenuItem>
                  <HuFlag onClick={() => i18n.changeLanguage("hu")} width={20} height={20} />
                </MenuItem>
              </div>
            </MenuItems>
          </Menu>
        </div>
      </div>
    </>
  );
}

export default main;
