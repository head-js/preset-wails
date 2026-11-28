import { useEffect, useState } from "react";
import { KVStoreService } from "../store";
import { SelectImage } from "../bindings/preset-wails/imagepickerservice.js";

const STORE_KEY = "settings.notes";

export function Settings() {
  const [value, setValue] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [status, setStatus] = useState(null);
  const [error, setError] = useState(null);
  const [avatar, setAvatar] = useState(null);

  const pickAvatar = () => {
    SelectImage().then((result) => {
      if (result) setAvatar(result.previewURL);
    });
  };

  useEffect(() => {
    KVStoreService.Get(STORE_KEY)
      .then((stored) => {
        setValue(typeof stored === "string" ? stored : "");
        setLoaded(true);
      })
      .catch((err) => setError(String(err)));
  }, []);

  const save = () => {
    setStatus("saving");
    setError(null);
    KVStoreService.Set(STORE_KEY, value)
      .then(() => setStatus("saved"))
      .catch((err) => {
        setStatus(null);
        setError(String(err));
      });
  };

  return (
    <div className="flex h-full flex-col gap-4 p-6">
      <h1 className="text-2xl font-bold">Settings</h1>
      <div className="flex flex-1 items-center justify-center">
        <button type="button" className="avatar cursor-pointer" onClick={pickAvatar}>
          <div className="flex h-32 w-32 items-center justify-center overflow-hidden rounded-full bg-base-200 ring ring-base-300 ring-offset-2 ring-offset-base-100">
            {avatar ? (
              <img src={avatar} alt="avatar" className="h-full w-full object-cover" />
            ) : (
              <span className="text-5xl text-base-content/30">+</span>
            )}
          </div>
        </button>
      </div>
      <textarea
        className="textarea textarea-bordered h-48 w-full"
        placeholder={loaded ? "Notes…" : "Loading…"}
        value={value}
        disabled={!loaded}
        onChange={(e) => {
          setValue(e.target.value);
          setStatus(null);
        }}
      />
      <div className="flex items-center gap-3">
        <button className="btn btn-primary" disabled={!loaded || status === "saving"} onClick={save}>
          {status === "saving" ? "Saving…" : "Save"}
        </button>
        {status === "saved" && <span className="text-success">Saved</span>}
        {error && <span className="text-error">{error}</span>}
      </div>
    </div>
  );
}
