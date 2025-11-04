basic.clearScreen()
let X = 0
let tiempo = 200
basic.forever(function () {
    for (let X = 0; X <= 4; X++) {
        led.plot(X, 0)
        basic.pause(tiempo)
        led.toggle(X, 0)
        basic.pause(tiempo)
    }
})
