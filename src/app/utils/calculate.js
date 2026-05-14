export function calculateModules(input, modules) {
    let best = {
        cost: Infinity,
        combination: [],
    };

    const memo = new Map();

    function solve(uI, aO, dO, cost, combo) {
        const key = `${uI}|${aO}|${dO}`;

        if (memo.has(key) && memo.get(key) <= cost) return;
        memo.set(key, cost);

        // ✅ requirement met
        if (uI === 0 && aO === 0 && dO === 0) {
            if (cost < best.cost) {
                best = {
                    cost,
                    combination: [...combo],
                };
            }
            return;
        }

        if (cost >= best.cost) return;

        // safety depth cap
        if (combo.length > 20) return;

        for (let m of modules) {
            const nextUI = Math.max(0, uI - m.ui);
            const nextAO = Math.max(0, aO - m.ao);
            const nextDO = Math.max(0, dO - m.do);

            solve(
                nextUI,
                nextAO,
                nextDO,
                cost + m.price,
                [...combo, m.name]
            );
        }
    }

    // ✅ correct start
    solve(input.aI + input.dI, input.aO, input.dO, 0, []);

    console.log(best);
    return best;
}