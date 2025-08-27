basic.forever(function () {
    if (input.pinIsPressed(TouchPin.P0)) {
        pins.digitalWritePin(DigitalPin.P0, 0)
        basic.showIcon(IconNames.Yes)
    } else {
        basic.showIcon(IconNames.No)
        music.play(music.tonePlayable(262, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
        pins.digitalWritePin(DigitalPin.P1, 0)
        basic.pause(500)
    }
})
