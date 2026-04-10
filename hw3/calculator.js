(function() {
    const el = document.querySelector(".calculator__display-text");
    const keys = document.querySelector(".calculator__keys");

    let s = "0";
    let fresh = false;

    const show = () => {
        el.textContent = s;
    };

    function evalOp(a, op, b) {
        if (op === "÷" && b === 0) return NaN;
        if (op === "+") return a + b;
        if (op === "\u2212") return a - b;
        if (op === "×") return a * b;
        return a / b;
    }

    function format(n) {
        return Number.isFinite(n) ? String(parseFloat(n.toPrecision(12))) : "Error";
    }

    keys.addEventListener("click", (e) => {
        const btn = e.target.closest("button");
        if (!btn) return;
        const k = btn.textContent.trim();

        if (k === "AC") {
            s = "0";
            fresh = false;
            show();
            return;
        }

        if (k === "=") {
            const m = s.match(/^(\d+)([+\u2212×÷])(\d+)$/);
            if (m) {
                s = format(evalOp(+m[1], m[2], +m[3]));
                fresh = true;
                show();
            }
            return;
        }

        if (/^\d$/.test(k)) {
            if (s === "Error" || fresh) {
                s = k;
                fresh = false;
            } else {
                const m = s.match(/^(\d+)([+\u2212×÷])(\d*)$/);
                if (m) {
                    const [, left, op, right] = m;
                    if (!right) s = left + op + k;
                    else if (right === "0" && k === "0") return;
                    else s = left + op + (right === "0" ? k : right + k);
                } else {
                    if (s === "0" && k === "0") return;
                    s = s === "0" ? k : s + k;
                }
            }
            show();
            return;
        }

        if (!"+\u2212×÷".includes(k) || s === "Error") return;

        let m = s.match(/^(\d+)([+\u2212×÷])(\d+)$/);
        if (m) {
            const v = format(evalOp(+m[1], m[2], +m[3]));
            s = v === "Error" ? "Error" : v + k;
        } else if ((m = s.match(/^(\d+)([+\u2212×÷])$/))) {
            s = m[1] + k;
        } else if (/^\d+$/.test(s)) {
            s = s + k;
        }

        fresh = false;
        show();
    });
})();
