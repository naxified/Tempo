"use client";

import { useEffect, useState, useTransition, type FormEvent } from "react";
import { joinNewsletterAction } from "@/app/_action";
import { Icon } from "@/components/shared/Icon";
import { FLAVOR_BY_ID } from "@/data/flavors";
import { load, save } from "@/lib/storage";

/** 25% off the first box for joining the list. Shows the code in place of the form once joined. */
export function Offer() {
  const f = FLAVOR_BY_ID.black;
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  const [code, setCode] = useState<string | null>(null);
  const [again, setAgain] = useState(false);
  const [pending, start] = useTransition();

  // Someone who already joined sees their code again instead of the form.
  useEffect(() => {
    const saved = load<{ email: string; code: string }>("list");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (saved?.code) setCode(saved.code);
  }, []);

  const join = (e: FormEvent) => {
    e.preventDefault();
    start(async () => {
      const res = await joinNewsletterAction(email);
      if (res.success) {
        setCode(res.data.code);
        setAgain(!!res.data.alreadyJoined);
        save("list", { email: res.data.email, code: res.data.code });
      } else setErr(res.message);
    });
  };

  return (
    <section className="zo" aria-labelledby="zo-h">
      <div className="wrap">
        <div className="zo-box">
          <img className="zo-sp" src={f.img.splash} alt="" aria-hidden="true" loading="lazy" />
          <img className="zo-can" src={f.img.cut} alt="" aria-hidden="true" loading="lazy" />
          <div className="zo-copy">
            <p className="zk">
              <span className="zk-dot" />
              First box offer
            </p>
            <h2 id="zo-h" className="zh2">
              25% off <em>your first box.</em>
            </h2>
            <p className="zo-p">Join the list for new flavors, limited drops and members-only cans. One email a week, never more.</p>
            {code ? (
              <div className="zo-ok" role="status">
                <b>{again ? "Welcome back." : "You\u2019re in."}</b>
                <span>Use this code at checkout:</span>
                <span className="zo-code">{code}</span>
              </div>
            ) : (
              <>
                <form className="zo-form" onSubmit={join} noValidate>
                  <label className="sr" htmlFor="zo-mail">
                    Email address
                  </label>
                  <input
                    id="zo-mail"
                    type="email"
                    placeholder="Your email address"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setErr("");
                    }}
                    autoComplete="email"
                    aria-invalid={!!err}
                  />
                  <button className="zb zb-volt" type="submit" disabled={pending}>
                    <span>{pending ? "Joining…" : "Get 25% off"}</span>
                    <Icon name="arrow" small />
                  </button>
                </form>
                {err && (
                  <p className="zo-err" role="alert">
                    {err}
                  </p>
                )}
                <p className="zo-fine">No spam. Unsubscribe in one click.</p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
