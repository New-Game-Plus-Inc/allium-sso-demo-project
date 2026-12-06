// Old demo, kept only as reference for the auth/MetaHuman/iframe tasks. Delete after Task 8.
import { useLayoutEffect, useRef, useState } from "react";
import sso from "@/config/sso.config";
import FlameMetaHuman from "./FlameMetaHuman";

const App = () => {
  const [email, setEmail] = useState<string>("ashik+lll@odyssey.stream");
  const [otp, setOtp] = useState<string>("");
  // const redirectUri = window.location.origin;

  const iframeRef = useRef<HTMLDivElement>(null);
  const [iframeMounted, setIframeMounted] = useState(false);

  useLayoutEffect(() => {
    sso
      .exchange()
      .then((res) => {
        console.log(res);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <div>
      <p>{import.meta.env.VITE_TEST_ENV}</p>
      <br />
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />

      <button
        onClick={() =>
          sso.login({
            email,
            // redirectUri,
            type: "otp",
          })
        }
      >
        Login
      </button>

      <button
        onClick={() =>
          sso.register({
            firstName: "John",
            lastName: "Doe",
            email,
            // redirectUri,
            type: "otp",
          })
        }
      >
        Register
      </button>

      <input type="text" onChange={(e) => setOtp(e.target.value)} />

      <button
        onClick={() =>
          sso.verifyOtp({
            email,
            otpCode: otp,
          })
        }
      >
        Verify Otp
      </button>

      <button
        onClick={() =>
          sso
            .refresh()
            .then((res) => {
              console.log(res);
            })
            .catch((err) => {
              console.log(err);
            })
        }
      >
        Refresh
      </button>

      <button
        onClick={() =>
          sso
            .logout()
            .then((res) => {
              console.log(res);
            })
            .catch((err) => {
              console.log(err);
            })
        }
      >
        Logout
      </button>

      {/* <button onClick={() => sso.getIframeSession()}>Get IFrame Token</button> */}

      <br />
      <br />

      <FlameMetaHuman />

      {/* iframe: avatar picker, Image To Face and the MetaHuman editor */}
      <section
        style={{
          border: "1px solid var(--border)",
          padding: 16,
          marginTop: 24,
        }}
      >
        <h2>Iframe</h2>
        <button
          disabled={iframeMounted}
          onClick={() =>
            sso
              .mountAvatarPicker(iframeRef.current!)
              .then(() => setIframeMounted(true))
              .catch((err) => console.log(err))
          }
        >
          Mount iframe
        </button>{" "}
        <button
          disabled={!iframeMounted}
          onClick={() => {
            iframeRef.current?.replaceChildren();
            setIframeMounted(false);
          }}
        >
          Unmount
        </button>
        <div
          ref={iframeRef}
          style={{
            width: "100%",
            height: 760,
            marginTop: 12,
            background: "#111",
          }}
        />
      </section>
    </div>
  );
};

export default App;
