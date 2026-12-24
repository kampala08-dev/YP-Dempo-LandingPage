import React, { useEffect, useState } from "react";

// Owner's announcements (25 Dec 2026). Real deadlines in WIB; each card removes itself once its date has passed.
const PROMO_ENDS_AT = Date.parse("2027-01-03T00:00:00+07:00"); // through 2 January 2027
const ASSESSMENT_ENDS_AT = Date.parse("2027-01-09T00:00:00+07:00"); // through 8 January 2027
const ASSESSMENT_SEATS_LEFT = 9; // counted by the clinic, not by the site: update by hand

const CARD = "flex flex-col justify-between rounded-[28px] border-[3px] border-yamet-ink p-5 sm:w-1/2 sm:p-6";
const TITLE = "text-[1.9rem] font-bold leading-[1.02] tracking-[-0.03em]";

export default function Promo() {
    const [now, setNow] = useState(() => Date.now());

    useEffect(() => {
        const timer = setInterval(() => setNow(Date.now()), 1000);
        return () => clearInterval(timer);
    }, []);

    const left = Math.floor((PROMO_ENDS_AT - now) / 1000);
    const showPromo = left > 0;
    const showAssessment = now < ASSESSMENT_ENDS_AT;
    if (!showPromo && !showAssessment) return null;

    const countdown = [
        ["Hari", Math.floor(left / 86400)],
        ["Jam", Math.floor(left / 3600) % 24],
        ["Menit", Math.floor(left / 60) % 60],
        ["Detik", left % 60],
    ];

    return (
        <div className="mt-10 flex flex-col gap-4 text-left sm:flex-row sm:justify-center" data-testid="promo">
            {showPromo && (
                <div className={`${CARD} bg-yamet-ink text-paper`} data-testid="promo-diskon">
                    <div>
                        <h2 className={TITLE}>
                            Diskon <span className="text-sun">50%</span> <span className="block">uang pangkal</span>
                        </h2>
                        <p className="mt-2 text-[1.05rem]">Berlaku sampai 2 Januari 2027</p>
                    </div>
                    {/* The date above says the same thing, so screen readers skip the ticking digits. */}
                    <div aria-hidden="true" className="mt-4 grid grid-cols-4 gap-2 text-center" data-testid="promo-countdown">
                        {countdown.map(([label, value]) => (
                            <div key={label}>
                                <span className="block rounded-[14px] bg-paper py-2 text-[1.7rem] font-bold leading-none tabular-nums text-yamet-ink">
                                    {String(value).padStart(2, "0")}
                                </span>
                                <span className="mt-1.5 block text-[0.95rem]">{label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {showAssessment && (
                <div className={`${CARD} bg-paper`} data-testid="promo-asesmen">
                    <div>
                        <h2 className={TITLE}>Asesmen Tumbuh Kembang Anak</h2>
                        <p className="mt-2 text-[1.05rem]">7–8 Januari 2027</p>
                    </div>
                    <p className="mt-4 flex items-center gap-3 text-[1.15rem] font-semibold">
                        Sisa kuota hanya{" "}
                        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-domain-komunikasi text-[1.7rem] font-black tabular-nums text-white">
                            {ASSESSMENT_SEATS_LEFT}
                        </span>
                    </p>
                </div>
            )}
        </div>
    );
}
