addLayer("p", {
    name: "prestige", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "x←2←2", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#ffe9e6",
    requires: new Decimal(5778), // Can be a function that takes requirement increases into account
    resource: "Big points", // Name of prestige currency
    baseResource: "points", // Name of resource prestige is based on
    baseAmount() {return player.points}, // Get the current amount of baseResource
    type: "normal", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 0.5, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        return new Decimal(1.5)
    },
    row: 0, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "p", description: "P: Reset for prestige points", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    upgrades: {
        11: {
    title: "First upgrade",
    description: "More point gain.",
    cost: new Decimal(1),
        },
    },
    milestones: {
        11: {
        requirementDescription: "1←2←2: 1 Pixel Cube",
        effectDescription: "See the next milestone",
        done() { return player.points.gte(1) }
        },
        12: {
        requirementDescription: "2←2←2: 4 Pixel Cubes",
        effectDescription: "Your Production Can Change",
        done() { return player.points.gte(4) }
        },
    },
    bars: {
        bigBar: {
            direction: RIGHT,
            width: 200,
            height: 50,
            progress() { return player.points.div(10000) },
            display() {
            return format(player.points) + " / 10,000 points"
            },
        unlocked() { return true },
        fillStyle: { "background-color": "#4CAF50" },
        baseStyle: { "background-color": "#333333" },
        borderStyle: { "border-color": "#ffffff" },
        textStyle: { "color": "#ffffff" }
    },
    },
    infoboxes: {
    lore: {
        title: "Left-arrow notation",
        body() { return "This notation is another way to describe down-arrow notation. At two elements (a←b), it is just a^b. At three elements (a←b←c), it is pretty much down-arrow notation. a for the base, b for what to raise to to, and c for the number of down arrows." },
    },
    },
    tabFormat: [
    "main-display",
    "milestones",
    "infoboxes",
    "blank",
    ["bar", "bigBar"],
    "prestige-button",
    "upgrades"
],
    layerShown(){return true}
})
