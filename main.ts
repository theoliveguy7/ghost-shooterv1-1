namespace SpriteKind {
    export const engi = SpriteKind.create()
    export const ranger = SpriteKind.create()
    export const Mage = SpriteKind.create()
    export const fireball = SpriteKind.create()
    export const turret = SpriteKind.create()
    export const playerloca = SpriteKind.create()
    export const enemypro = SpriteKind.create()
    export const aoe = SpriteKind.create()
    export const go = SpriteKind.create()
    export const display = SpriteKind.create()
    export const sentryprojectile = SpriteKind.create()
}
// ten waves
// 
// scouts -
// 
// fast weak
// 
// rocketeers -
// 
// big rocket launcher
// 
// snipers -
// 
// snipe
// 
// heavies -
// 
// machine gun.
// 
// commander.
// 
// tank.
spriteutils.onSpriteKindUpdateInterval(SpriteKind.display, 100, function (sprite) {
    for (let index = 0; index < 4; index++) {
        sprite.changeScale(-0.25, ScaleAnchor.Middle)
        pause(100)
    }
    sprites.destroy(sprite)
})
controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
    if (controller.A.isPressed() && controller.B.isPressed()) {
        tiles.placeOnRandomTile(mySprite, sprites.castle.tileGrass1)
        if (sprites.allOfKind(SpriteKind.Enemy).length != 0) {
            for (let index = 0; index <= sprites.allOfKind(SpriteKind.Enemy).length - 1; index++) {
                tiles.placeOnRandomTile(sprites.allOfKind(SpriteKind.Enemy)[index], sprites.castle.tileGrass1)
            }
        } else {
            enemy_count = 0
            sentrycount = 0
        }
    }
})
spriteutils.onSpriteKindUpdateInterval(SpriteKind.turret, 300, function (sprite) {
    if (spriteutils.getSpritesWithin(SpriteKind.Enemy, 80, sprite).length < 1) {
        sentrypellet = sprites.create(img`
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . 5 5 . . . . . . . 
            . . . . . . . 5 5 . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            `, SpriteKind.sentryprojectile)
        sprites.destroy(sentrypellet)
    } else {
        sentrypellet = sprites.create(img`
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . 5 5 . . . . . . . 
            . . . . . . . 5 5 . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            `, SpriteKind.sentryprojectile)
        sentryrangecount = 80
    }
    while (sentryrangecount > 0) {
        sentrytargetlist = spriteutils.getSpritesWithin(SpriteKind.Enemy, 80 - sentryrangecount, mySprite)
        sentryrangecount += -1
    }
    music.play(music.createSoundEffect(WaveShape.Sine, 5000, 2751, 255, 161, 200, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.InBackground)
    sprites.setDataSprite(sprite, "target", sentrytargetlist[0])
    sentrypellet.setPosition(sprite.x, sprite.y)
    spriteutils.setVelocityAtAngle(sentrypellet, spriteutils.angleFrom(sprite, sprites.readDataSprite(sprite, "target")), 140)
    sprites.changeDataNumberBy(sprite, "rocketattack", 1)
    sentrytargetrange = 0
    sentrypellet.setFlag(SpriteFlag.DestroyOnWall, true)
    sprites.setDataNumber(sentrypellet, "dmg", 1)
    Render.setSpriteAttribute(sentrypellet, RCSpriteAttribute.ZOffset, 0)
    if (sprites.readDataNumber(sprite, "rocketattack") == 5) {
        music.play(music.createSoundEffect(WaveShape.Noise, 544, 544, 186, 255, 500, SoundExpressionEffect.Tremolo, InterpolationCurve.Curve), music.PlaybackMode.InBackground)
        sentrypellet = sprites.create(img`
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . 4 4 . . . . . . . 
            . . . . . . 4 5 2 4 . . . . . . 
            . . . . . . 4 2 5 4 . . . . . . 
            . . . . . . . 4 4 . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            `, SpriteKind.sentryprojectile)
        sprites.setDataNumber(sentrypellet, "dmg", 3)
        sentrypellet.setPosition(sprite.x, sprite.y)
        spriteutils.setVelocityAtAngle(sentrypellet, spriteutils.angleFrom(sprite, sprites.readDataSprite(sprite, "target")), 90)
        sentrypellet.setFlag(SpriteFlag.DestroyOnWall, true)
        Render.setSpriteAttribute(sentrypellet, RCSpriteAttribute.ZOffset, 5)
        Render.setSpriteAttribute(sentrypellet, RCSpriteAttribute.ZVelocity, -2)
        sprites.setDataNumber(sprite, "rocketattack", 0)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Mage, function (sprite, otherSprite) {
    if (controller.A.isPressed()) {
        game.showLongText("hey sonny i am the mage. i am here to visit my wife and to tell her stories. my wife gave me her old toy wand she had it as a kid. she always said it was magical, i never believed that. she said it could summon a fireball and also summon blasts of magic.", DialogLayout.Bottom)
    }
    if (controller.B.isPressed()) {
        game.showLongText("Mage: why good day sonny, so you picked me? well let this old folk tell you the things i do. to start off i have this thing called mana, it regens overtime! my main ability is a blast of arcane energy, it can deal high damage and takes 10 mana. then for my B(X) ability i summon a massive fireball that deals HUGE damage but takes 25 mana.", DialogLayout.Bottom)
        _class = "Mage"
        info.setScore(100)
        info.setLife(75)
        start(1)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.go, function (sprite, otherSprite) {
    sprites.destroyAllSpritesOfKind(SpriteKind.go)
    if (_class == "Engineer") {
        info.setLife(125)
        info.setScore(6)
    } else if (_class == "Ranger") {
        info.setLife(100)
        info.setScore(20)
    } else {
        info.setLife(75)
        info.setScore(100)
    }
    go2 += 1
    start(go2)
})
sprites.onOverlap(SpriteKind.Enemy, SpriteKind.Projectile, function (sprite, otherSprite) {
    if (sprites.readDataNumber(otherSprite, "protype") == 2) {
        sprites.setDataNumber(otherSprite, "dmg", sprites.readDataNumber(otherSprite, "protype") + precision)
        cd += -500
        if (precision < 5) {
            precision += 1
        }
    }
    if (sprites.readDataNumber(otherSprite, "protype") == 3) {
        sprites.setDataNumber(otherSprite, "dmg", sprites.readDataNumber(otherSprite, "protype") + precision)
        if (precision < 5) {
            precision += 2
        }
    }
    if (sprites.readDataString(otherSprite, "effect") != "") {
        sprites.setDataString(sprite, "effect", sprites.readDataString(otherSprite, "effect"))
        sprites.setDataNumber(sprite, "effectdur", sprites.readDataNumber(otherSprite, "effectdur"))
        sprites.setDataNumber(sprite, "effectdmg", sprites.readDataNumber(otherSprite, "effectdmg"))
    }
    sprites.changeDataNumberBy(sprite, "hp", sprites.readDataNumber(otherSprite, "dmg") * -1)
    sprite.sayText(sprites.readDataNumber(sprite, "hp"))
    if (_class != "Mage") {
        sprites.destroy(otherSprite)
    }
    music.play(music.createSoundEffect(
    WaveShape.Noise,
    randint(1000, 3000),
    randint(1000, 3000),
    63,
    63,
    100,
    SoundExpressionEffect.Warble,
    InterpolationCurve.Logarithmic
    ), music.PlaybackMode.InBackground)
    if (sprites.readDataNumber(sprite, "hp") <= 0) {
        sprites.destroy(sprite)
        enemy_count += -1
    }
    pause(500)
})
scene.onHitWall(SpriteKind.sentryprojectile, function (sprite, location) {
    sprites.destroy(sprite)
})
scene.onOverlapTile(SpriteKind.Player, sprites.castle.tileDarkGrass3, function (sprite, location) {
    tutoriAl(1)
})
function enemymove (sprite: Sprite) {
    if (sprites.readDataNumber(sprite, "hp") > 0) {
        if (sprites.readDataNumber(sprite, "type") == 0) {
            spriteutils.onSpriteUpdateInterval(sprite, 200, function (sprite) {
                if (spriteutils.distanceBetween(sprite, mySprite) > 30) {
                    spriteutils.setVelocityAtAngle(sprite, spriteutils.angleFrom(sprite, Render.getRenderSpriteInstance()), 40)
                } else {
                    spriteutils.setVelocityAtAngle(sprite, spriteutils.angleFrom(Render.getRenderSpriteInstance(), sprite), 30)
                }
            })
        }
    }
    if (sprites.readDataNumber(sprite, "hp") > 0) {
        if (sprites.readDataNumber(sprite, "type") == 1) {
            spriteutils.onSpriteUpdateInterval(sprite, 200, function (sprite) {
                if (spriteutils.distanceBetween(sprite, mySprite) > 50) {
                    spriteutils.setVelocityAtAngle(sprite, spriteutils.angleFrom(sprite, Render.getRenderSpriteInstance()), 25)
                } else {
                    spriteutils.setVelocityAtAngle(sprite, spriteutils.angleFrom(Render.getRenderSpriteInstance(), sprite), 15)
                }
            })
        }
    }
    if (sprites.readDataNumber(sprite, "hp") > 0) {
        if (sprites.readDataNumber(sprite, "type") == 2) {
            spriteutils.onSpriteUpdateInterval(sprite, 100, function (sprite) {
                if (spriteutils.distanceBetween(sprite, mySprite) < 80) {
                    spriteutils.setVelocityAtAngle(sprite, spriteutils.angleFrom(Render.getRenderSpriteInstance(), sprite), 10)
                } else {
                    spriteutils.setVelocityAtAngle(sprite, spriteutils.angleFrom(sprite, Render.getRenderSpriteInstance()), 0)
                }
            })
        }
    }
    if (sprites.readDataNumber(sprite, "hp") > 0) {
        if (sprites.readDataNumber(sprite, "type") == 3) {
            spriteutils.onSpriteUpdateInterval(sprite, 200, function (sprite) {
                if (spriteutils.distanceBetween(sprite, mySprite) < 40) {
                    spriteutils.setVelocityAtAngle(sprite, spriteutils.angleFrom(sprite, Render.getRenderSpriteInstance()), 20)
                } else {
                    spriteutils.setVelocityAtAngle(sprite, spriteutils.angleFrom(Render.getRenderSpriteInstance(), sprite), 10)
                }
            })
        }
    }
}
function dialogue (_class: string, event: string) {
    if (_class == "Engineer") {
        if (event == "next stage") {
            if (Math.percentChance(33)) {
                game.showLongText("Engineer: Nice work buddy.", DialogLayout.Bottom)
            } else if (Math.percentChance(33)) {
                game.showLongText("Engineer: Great job there.", DialogLayout.Bottom)
            } else {
                game.showLongText("Engineer: New level unlocked.", DialogLayout.Bottom)
            }
        }
        if (event == "win") {
            if (Math.percentChance(33)) {
                game.showLongText("Engineer: That was, kinda freighting.", DialogLayout.Bottom)
            } else if (Math.percentChance(33)) {
                game.showLongText("Engineer: Imma make a blueprint that makes them get better", DialogLayout.Bottom)
            } else {
                game.showLongText("Engineer: Job well done buddy.", DialogLayout.Bottom)
            }
        }
        if (event == "sentrykill") {
            if (Math.percentChance(15)) {
                if (Math.percentChance(33)) {
                    game.showLongText("Engineer: Nice goin' sentry.", DialogLayout.Bottom)
                } else if (Math.percentChance(33)) {
                    game.showLongText("Engineer: Imma build that thing a trophy", DialogLayout.Bottom)
                } else {
                    game.showLongText("Engineer: that gun deserves a raise.", DialogLayout.Bottom)
                }
            }
        }
    }
    if (_class == "Ranger") {
        if (event == "next stage") {
            if (Math.percentChance(33)) {
                game.showLongText("Ranger: Radical dude.", DialogLayout.Bottom)
            } else if (Math.percentChance(33)) {
                game.showLongText("Ranger: Thats so dope!", DialogLayout.Bottom)
            } else {
                game.showLongText("Ranger: Looks like a new area has been found.", DialogLayout.Bottom)
            }
        }
        if (event == "win") {
            if (Math.percentChance(33)) {
                game.showLongText("Ranger: GG EZ.", DialogLayout.Bottom)
            } else if (Math.percentChance(33)) {
                game.showLongText("Ranger: I kicked their butts bruh.", DialogLayout.Bottom)
            } else {
                game.showLongText("Ranger:  I beat em' like a Bop It!", DialogLayout.Bottom)
            }
        }
    }
    if (_class == "Mage") {
        if (event == "next stage") {
            if (Math.percentChance(33)) {
                game.showLongText("Mage: Job well done.", DialogLayout.Bottom)
            } else if (Math.percentChance(33)) {
                game.showLongText("Mage: Looks like i still got it.", DialogLayout.Bottom)
            } else {
                game.showLongText("Mage: Oh whats this? More land awaits.", DialogLayout.Bottom)
            }
        }
        if (event == "win") {
            if (Math.percentChance(33)) {
                game.showLongText("Mage: Well i'd be chuffed.", DialogLayout.Bottom)
            } else if (Math.percentChance(33)) {
                game.showLongText("Mage: Turns out she aint lyin.", DialogLayout.Bottom)
            } else {
                game.showLongText("Mage: I deserve a nap.", DialogLayout.Bottom)
            }
        }
    }
}
scene.onHitWall(SpriteKind.enemypro, function (sprite, location) {
    sprites.destroy(sprite)
})
scene.onOverlapTile(SpriteKind.Player, sprites.castle.tilePath5, function (sprite, location) {
    tutoriAl(2)
    pause(500)
})
spriteutils.onSpriteKindUpdateInterval(SpriteKind.Enemy, 1000, function (sprite) {
    if (sprites.readDataString(sprite, "effect") != "") {
        if (sprites.readDataNumber(sprite, "effectdur") > 0) {
            if (sprites.readDataNumber(sprite, "hp") > 0) {
                if (sprites.readDataString(sprite, "effect") == "fire") {
                    sprites.changeDataNumberBy(sprite, "hp", sprites.readDataNumber(sprite, "effectdmg") * -1)
                    sprites.changeDataNumberBy(sprite, "effectdur", -1)
                    sprite.sayText(sprites.readDataNumber(sprite, "hp"), 200, false)
                }
            } else {
                sprites.destroy(sprite)
                enemy_count += -1
            }
        } else {
            sprites.setDataString(sprite, "effect", "")
            sprites.setDataNumber(sprite, "effectdmg", 0)
        }
    }
})
// Engi -
// 
// he is 25 and he goes to the gym everyday
// 
// Ranger -
// 
// he is 15
// 
// mage -
// 
// he is 70 damn unc
function enemy (opp: Sprite) {
    if (sprites.readDataNumber(opp, "hp") > 0) {
        if (sprites.readDataNumber(opp, "type") == 0) {
            spriteutils.onSpriteUpdateInterval(opp, 3000, function (sprite) {
                music.play(music.createSoundEffect(WaveShape.Noise, 985, 859, 53, 60, 100, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
                for (let index = 0; index < randint(2, 3); index++) {
                    hitscanpro = sprites.createProjectileFromSprite(img`
                        . . . . . . . . . . . . . . . . 
                        . . . . . . . . . . . . . . . . 
                        . . . . . . . . . . . . . . . . 
                        . . . . . . . . . . . . . . . . 
                        . . . . . . . . . . . . . . . . 
                        . . . . . . . . . . . . . . . . 
                        . . . . . . . . . . . . . . . . 
                        . . . . . . . 9 9 . . . . . . . 
                        . . . . . . . 9 9 . . . . . . . 
                        . . . . . . . . . . . . . . . . 
                        . . . . . . . . . . . . . . . . 
                        . . . . . . . . . . . . . . . . 
                        . . . . . . . . . . . . . . . . 
                        . . . . . . . . . . . . . . . . 
                        . . . . . . . . . . . . . . . . 
                        . . . . . . . . . . . . . . . . 
                        `, opp, 0, 0)
                    hitscanpro.setKind(SpriteKind.enemypro)
                    spriteutils.setVelocityAtAngle(hitscanpro, spriteutils.angleFrom(opp, Render.getRenderSpriteInstance()) + randint(-1 / Math.PI, 1 / Math.PI), randint(60, 90))
                    sprites.setDataNumber(hitscanpro, "dmg", 2)
                    sprites.setDataNumber(hitscanpro, "protype", 0)
                }
            })
        }
    }
    if (sprites.readDataNumber(opp, "hp") > 0) {
        if (sprites.readDataNumber(opp, "type") == 1) {
            music.play(music.createSoundEffect(WaveShape.Noise, 1, 291, 0, 60, 1000, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
            spriteutils.onSpriteUpdateInterval(opp, 5000, function (sprite) {
                hitscanpro = sprites.createProjectileFromSprite(assets.image`myImage1`, opp, 0, 0)
                hitscanpro.setKind(SpriteKind.enemypro)
                spriteutils.setVelocityAtAngle(hitscanpro, spriteutils.angleFrom(opp, Render.getRenderSpriteInstance()), 60)
                sprites.setDataNumber(hitscanpro, "dmg", 3)
                sprites.setDataNumber(hitscanpro, "protype", 1)
            })
        }
    }
    if (sprites.readDataNumber(opp, "hp") > 0) {
        if (sprites.readDataNumber(opp, "type") == 2) {
            spriteutils.onSpriteUpdateInterval(opp, 5000, function (sprite) {
                hitscanpro = sprites.createProjectileFromSprite(img`
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . 9 9 . . . . . . . 
                    . . . . . . . 9 9 . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    `, opp, 0, 0)
                hitscanpro.setKind(SpriteKind.enemypro)
                spriteutils.setVelocityAtAngle(hitscanpro, spriteutils.angleFrom(opp, Render.getRenderSpriteInstance()), 200)
                sprites.setDataNumber(hitscanpro, "dmg", 8)
                sprites.setDataNumber(hitscanpro, "protype", 0)
            })
        }
    }
    if (sprites.readDataNumber(opp, "hp") > 0) {
        if (sprites.readDataNumber(opp, "type") == 3) {
            spriteutils.onSpriteUpdateInterval(opp, 200, function (sprite) {
                hitscanpro = sprites.createProjectileFromSprite(img`
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . 9 9 . . . . . . . 
                    . . . . . . . 9 9 . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    `, opp, 0, 0)
                hitscanpro.setKind(SpriteKind.enemypro)
                spriteutils.setVelocityAtAngle(hitscanpro, spriteutils.angleFrom(opp, Render.getRenderSpriteInstance()) + randint(-0.5 / Math.PI, 0.5 / Math.PI), 100)
                sprites.setDataNumber(hitscanpro, "dmg", 1)
                sprites.setDataNumber(hitscanpro, "protype", 0)
            })
        }
    }
}
sprites.onOverlap(SpriteKind.Enemy, SpriteKind.sentryprojectile, function (sprite, otherSprite) {
    sprites.changeDataNumberBy(sprite, "hp", sprites.readDataNumber(otherSprite, "dmg") * -1)
    sprites.destroy(otherSprite)
    music.play(music.createSoundEffect(
    WaveShape.Noise,
    randint(1000, 3000),
    randint(2000, 3000),
    63,
    63,
    100,
    SoundExpressionEffect.Warble,
    InterpolationCurve.Logarithmic
    ), music.PlaybackMode.InBackground)
    sprite.sayText(sprites.readDataNumber(sprite, "hp"))
    if (sprites.readDataNumber(sprite, "hp") <= 0) {
        enemy_count += -1
        sprites.destroy(sprite)
    }
    pause(1000)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.engi, function (sprite, otherSprite) {
    if (controller.A.isPressed()) {
        game.showLongText("Hey look buddy. I am a engineer, from Acadia University. Im here today because i was really bored and i wanted something to do. I use this shotgun i found and i  can build sentries!", DialogLayout.Bottom)
    }
    if (controller.B.isPressed()) {
        game.showLongText("Engineer: Hey partner, Lemme show you my stuff. First off lets talk about my shotgun, the shotgun fires 6 pellets that deal 1 damage and have a chance to crit for 3x damage, its pretty effective and gets the job done, You can shoot it using the A(space) button. Next is my Sentry Gun or SG for short, you can build it by pressing the B(X) button, it fires pellets rapidly and it also fires rockets every 5th shot! ", DialogLayout.Bottom)
        _class = "Engineer"
        info.setScore(6)
        info.setLife(125)
        start(1)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.aoe, function (sprite, otherSprite) {
    info.changeLifeBy(sprites.readDataNumber(otherSprite, "dmg") * -1)
    sprites.destroy(otherSprite)
    pause(500)
})
function tutoriAl (area: number) {
    if (area == 0) {
    	
    }
}
function explosion (explo: Sprite, loc: Sprite) {
    explo.scale = 0.1
    for (let index = 0; index < 6; index++) {
        explo.changeScale(0.2, ScaleAnchor.Middle)
        pause(100)
    }
    pause(100)
    sprites.destroy(explo, effects.fire, 100)
}
scene.onHitWall(SpriteKind.Projectile, function (sprite, location) {
    precision = 0
    sprites.destroy(sprite)
})
function destroy (text: Sprite) {
	
}
/**
 * upgrades:
 * 
 * beat the miniboss on wave 5
 * 
 * ENGI:
 * 
 * better design:
 * 
 * sentry has rockets, more hp and fires faster
 * 
 * Pump Shotgun:
 * 
 * 3x damage per pellet and can crit for 3x +2 max ammo damage(5%)
 * 
 * RANGER:
 * 
 * Paintball gun:
 * 
 * 16 ammo, +1 damage, attacks faster. deal ramping damage
 * 
 * Snowball Cannon:
 * 
 * 10 ammo, Slow enemies, attacks faster based on how many enemies frozen, deal +3 damage to frozen enemies.
 * 
 * MAGE:
 * 
 * Arcane Mastery:
 * 
 * +50 max mana, buffs main attack dmg by 6,  At 75 mana or higher fire arcane blasts for free and faster for 5 seconds, takes 75 mana. At 150 mana fire a huge beam of arcane energy(fire a beam projectile every 0.08s, deals 3 damage and knocks enemies back), takes all mana.
 * 
 * Fire Mastery:
 * 
 * +100 max mana, replaces a with a flame thrower (2 damage, fires every 0.2s, 5 mana cost ignites enemies on fire). At 100 mana B deals 30 damage to all enemies on fire takes 100 mana. At 200 mana leap into the air and fire massive fireballs from the sky, (fires 5 10dmg fireballs)
 */
/**
 * Ranger Rework:
 * 
 * Base damage = 2
 * 
 * Base attack speed = 800
 * 
 * Precision: each hit in a row increases damage by 1 up to 5
 * 
 * as well as increasing attack speed by 100ms (up to 300) It also decreases B cd by 500ms
 * 
 * Missing more than 2 shots in a row decreases precision. Max of 5 stacks
 * 
 * B: Power pellet:
 * 
 * 4>9s cd
 * 
 * Deals (5+P) damage
 * 
 * grants 2 stacks of precision.
 * 
 * makes enemy take double damage from the next normal pellet.
 */
function start (wave: number) {
    softlockpreventer = 0
    if (wave == 1) {
        tiles.setCurrentTilemap(tilemap`level2`)
        tiles.placeOnTile(mySprite, tiles.getTileLocation(5, 6))
        enemy_count = 20
        sprites.destroy(magee)
        sprites.destroy(engineer)
        sprites.destroy(range)
        go2 += 1
        game.splash("SERVER: Stage 0-1", "Scouts")
        for (let index = 0; index < 20; index++) {
            scout = sprites.create(assets.image`scout`, SpriteKind.Enemy)
            sprites.setDataNumber(scout, "hp", 4)
            sprites.setDataNumber(scout, "type", 0)
            tiles.placeOnRandomTile(scout, sprites.castle.tileGrass1)
            enemy(scout)
            enemymove(scout)
            pause(1000)
        }
    }
    if (wave == 2) {
        tiles.setCurrentTilemap(tilemap`level0`)
        enemy_count = 10
        tiles.placeOnTile(mySprite, tiles.getTileLocation(5, 6))
        game.splash("SERVER: Stage 0-2", "Rocketeers")
        for (let index = 0; index < 10; index++) {
            mySprite2 = sprites.create(assets.image`rocketeer`, SpriteKind.Enemy)
            sprites.setDataNumber(mySprite2, "hp", 9)
            sprites.setDataNumber(mySprite2, "type", 1)
            tiles.placeOnRandomTile(mySprite2, sprites.castle.tileGrass1)
            enemy(mySprite2)
            enemymove(mySprite2)
            pause(2000)
        }
    }
    if (wave == 3) {
        tiles.setCurrentTilemap(tilemap`level6`)
        enemy_count = 20
        tiles.placeOnTile(mySprite, tiles.getTileLocation(9, 9))
        game.splash("SERVER: Stage 0-3", "Rocketeers, Scouts")
        for (let index = 0; index < 5; index++) {
            mySprite2 = sprites.create(assets.image`rocketeer`, SpriteKind.Enemy)
            sprites.setDataNumber(mySprite2, "hp", 9)
            sprites.setDataNumber(mySprite2, "type", 1)
            tiles.placeOnRandomTile(mySprite2, sprites.castle.tileGrass1)
            enemy(mySprite2)
            enemymove(mySprite2)
            pause(1000)
            for (let index = 0; index < 3; index++) {
                scout = sprites.create(assets.image`scout`, SpriteKind.Enemy)
                sprites.setDataNumber(scout, "hp", 6)
                sprites.setDataNumber(scout, "type", 0)
                tiles.placeOnRandomTile(scout, sprites.castle.tileGrass1)
                enemy(scout)
                enemymove(scout)
                pause(200)
            }
            pause(3000)
        }
    }
    if (wave == 4) {
        tiles.setCurrentTilemap(tilemap`level8`)
        enemy_count = 15
        tiles.placeOnTile(mySprite, tiles.getTileLocation(9, 9))
        game.splash("SERVER: Stage 0-4", "Snipers, Scouts")
        for (let index = 0; index < 5; index++) {
            mySprite2 = sprites.create(assets.image`Sniper`, SpriteKind.Enemy)
            sprites.setDataNumber(mySprite2, "hp", 5)
            sprites.setDataNumber(mySprite2, "type", 2)
            tiles.placeOnRandomTile(mySprite2, sprites.castle.tileGrass1)
            enemy(mySprite2)
            enemymove(mySprite2)
            pause(500)
            for (let index = 0; index < 2; index++) {
                scout = sprites.create(assets.image`scout`, SpriteKind.Enemy)
                sprites.setDataNumber(scout, "hp", 6)
                sprites.setDataNumber(scout, "type", 0)
                tiles.placeOnRandomTile(scout, sprites.castle.tileGrass1)
                enemy(scout)
                enemymove(scout)
                pause(500)
            }
            pause(2000)
        }
    }
    if (wave == 5) {
        tiles.setCurrentTilemap(tilemap`level10`)
        enemy_count = 12
        tiles.placeOnTile(mySprite, tiles.getTileLocation(9, 9))
        game.splash("SERVER: Stage 0-5", "Heavies, Scouts")
        for (let index = 0; index < 2; index++) {
            mySprite2 = sprites.create(assets.image`heavy`, SpriteKind.Enemy)
            sprites.setDataNumber(mySprite2, "hp", 22)
            sprites.setDataNumber(mySprite2, "type", 3)
            tiles.placeOnRandomTile(mySprite2, sprites.castle.tileGrass1)
            enemy(mySprite2)
            enemymove(mySprite2)
            pause(1000)
            for (let index = 0; index < 5; index++) {
                scout = sprites.create(assets.image`scout`, SpriteKind.Enemy)
                sprites.setDataNumber(scout, "hp", 6)
                sprites.setDataNumber(scout, "type", 0)
                tiles.placeOnRandomTile(scout, sprites.castle.tileGrass1)
                enemy(scout)
                enemymove(scout)
                pause(2000)
            }
            pause(5000)
        }
    }
    if (wave == 6) {
        tiles.setCurrentTilemap(tilemap`level12`)
        enemy_count = 16
        tiles.placeOnTile(mySprite, tiles.getTileLocation(2, 2))
        game.splash("SERVER: Stage 0-6", "Snipers, Scouts, Rocketeers.")
        for (let index = 0; index < 4; index++) {
            mySprite2 = sprites.create(assets.image`Sniper`, SpriteKind.Enemy)
            sprites.setDataNumber(mySprite2, "hp", 5)
            sprites.setDataNumber(mySprite2, "type", 2)
            tiles.placeOnRandomTile(mySprite2, sprites.castle.tileGrass1)
            enemy(mySprite2)
            enemymove(mySprite2)
            pause(1000)
            for (let index = 0; index < 2; index++) {
                scout = sprites.create(assets.image`scout`, SpriteKind.Enemy)
                sprites.setDataNumber(scout, "hp", 6)
                sprites.setDataNumber(scout, "type", 0)
                tiles.placeOnRandomTile(scout, sprites.castle.tileGrass1)
                enemy(scout)
                enemymove(scout)
                pause(2000)
            }
            scout = sprites.create(assets.image`rocketeer`, SpriteKind.Enemy)
            sprites.setDataNumber(scout, "hp", 9)
            sprites.setDataNumber(scout, "type", 1)
            tiles.placeOnRandomTile(scout, sprites.castle.tileGrass1)
            enemy(scout)
            enemymove(scout)
            pause(5000)
        }
    }
    if (wave == 7) {
        tiles.setCurrentTilemap(tilemap`level14`)
        enemy_count = 12
        tiles.placeOnTile(mySprite, tiles.getTileLocation(2, 2))
        game.splash("SERVER: Stage 0-7", "Snipers, Heavies, Rocketeers.")
        for (let index = 0; index < 3; index++) {
            mySprite2 = sprites.create(assets.image`rocketeer`, SpriteKind.Enemy)
            sprites.setDataNumber(mySprite2, "hp", 11)
            sprites.setDataNumber(mySprite2, "type", 1)
            tiles.placeOnRandomTile(mySprite2, sprites.castle.tileGrass1)
            enemy(mySprite2)
            enemymove(mySprite2)
            pause(1000)
            for (let index = 0; index < 2; index++) {
                scout = sprites.create(assets.image`Sniper`, SpriteKind.Enemy)
                sprites.setDataNumber(scout, "hp", 5)
                sprites.setDataNumber(scout, "type", 2)
                tiles.placeOnRandomTile(scout, sprites.castle.tileGrass1)
                enemy(scout)
                enemymove(scout)
                pause(200)
            }
            scout = sprites.create(assets.image`heavy`, SpriteKind.Enemy)
            sprites.setDataNumber(scout, "hp", 22)
            sprites.setDataNumber(scout, "type", 3)
            tiles.placeOnRandomTile(scout, sprites.castle.tileGrass1)
            enemy(scout)
            enemymove(scout)
            pause(1000)
        }
    }
    if (wave == 8) {
        tiles.setCurrentTilemap(tilemap`level18`)
        enemy_count = 24
        tiles.placeOnTile(mySprite, tiles.getTileLocation(2, 2))
        game.splash("SERVER: Stage 0-8", "Snipers, Scouts, Rocketeers.")
        for (let index = 0; index < 3; index++) {
            mySprite2 = sprites.create(assets.image`rocketeer`, SpriteKind.Enemy)
            sprites.setDataNumber(mySprite2, "hp", 11)
            sprites.setDataNumber(mySprite2, "type", 1)
            tiles.placeOnRandomTile(mySprite2, sprites.castle.tileGrass1)
            enemy(mySprite2)
            enemymove(mySprite2)
            pause(1000)
            for (let index = 0; index < 5; index++) {
                scout = sprites.create(assets.image`scout0`, SpriteKind.Enemy)
                sprites.setDataNumber(scout, "hp", 6)
                sprites.setDataNumber(scout, "type", 0)
                tiles.placeOnRandomTile(scout, sprites.castle.tileGrass1)
                enemy(scout)
                enemymove(scout)
                pause(200)
            }
            pause(2000)
            for (let index = 0; index < 2; index++) {
                scout = sprites.create(assets.image`Sniper`, SpriteKind.Enemy)
                sprites.setDataNumber(scout, "hp", 5)
                sprites.setDataNumber(scout, "type", 2)
                tiles.placeOnRandomTile(scout, sprites.castle.tileGrass1)
                enemy(scout)
                enemymove(scout)
                pause(500)
            }
        }
    }
    if (wave == 9) {
        tiles.setCurrentTilemap(tilemap`level21`)
        enemy_count = 40
        tiles.placeOnTile(mySprite, tiles.getTileLocation(5, 6))
        game.splash("SERVER: Stage 0-9", "Snipers, Scouts, Rocketeers, Heavies.")
        for (let index = 0; index < 4; index++) {
            mySprite2 = sprites.create(assets.image`rocketeer`, SpriteKind.Enemy)
            sprites.setDataNumber(mySprite2, "hp", 11)
            sprites.setDataNumber(mySprite2, "type", 1)
            tiles.placeOnRandomTile(mySprite2, sprites.castle.tileGrass1)
            enemy(mySprite2)
            enemymove(mySprite2)
            pause(1000)
            for (let index = 0; index < 5; index++) {
                scout = sprites.create(assets.image`scout0`, SpriteKind.Enemy)
                sprites.setDataNumber(scout, "hp", 6)
                sprites.setDataNumber(scout, "type", 0)
                tiles.placeOnRandomTile(scout, sprites.castle.tileGrass1)
                enemy(scout)
                enemymove(scout)
                pause(100)
            }
            pause(2000)
            for (let index = 0; index < 2; index++) {
                scout = sprites.create(assets.image`Sniper`, SpriteKind.Enemy)
                sprites.setDataNumber(scout, "hp", 5)
                sprites.setDataNumber(scout, "type", 2)
                tiles.placeOnRandomTile(scout, sprites.castle.tileGrass1)
                enemy(scout)
                enemymove(scout)
                pause(500)
            }
            for (let index = 0; index < 2; index++) {
                scout = sprites.create(assets.image`heavy`, SpriteKind.Enemy)
                sprites.setDataNumber(scout, "hp", 22)
                sprites.setDataNumber(scout, "type", 3)
                tiles.placeOnRandomTile(scout, sprites.castle.tileGrass1)
                enemy(scout)
                enemymove(scout)
                pause(1000)
            }
            pause(10000)
        }
    }
}
function sentryfunc () {
	
}
/**
 */
sprites.onOverlap(SpriteKind.Player, SpriteKind.ranger, function (sprite, otherSprite) {
    if (controller.A.isPressed()) {
        game.showLongText("Ayeeee! Whatup!?! I am the RANGER! Im a skateboarder becuz ofc i am gng, i left it at home sadly, I really like ghosts, they are dope! I use a slingshot, (i stole it lol). It can fire a \"special\" pellet(not explosive i swear) to dominate things!", DialogLayout.Bottom)
    }
    if (controller.B.isPressed()) {
        game.showLongText("Ranger: SUP Broski, so you picked the one and only. THE RANGER!!! well i must tell you what i do. I use a slingshot, but it is not any normal slingshot. it has this feature called precision, the more shots you hit with my attacks, you attack faster and do more damage! But be careful cuz if u hit a wall with a pellet. womp womp there goes all of ur precision. Anyways sorry bout that, now my attacks: My A(space) attack fires a single pellet that deals decent damage. My B(X) attack fires a super pellet that deals HUGE damage and grants double precision!!!", DialogLayout.Bottom)
        _class = "Ranger"
        info.setScore(20)
        info.setLife(100)
        start(1)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.enemypro, function (sprite, otherSprite) {
    info.changeLifeBy(sprites.readDataNumber(otherSprite, "dmg") * -1)
    if (sprites.readDataNumber(otherSprite, "protype") == 1) {
        aoe2 = sprites.create(img`
            . 3 . . . . . . . . . . . 4 . . 
            . 3 3 . . . . . . . . . 4 4 . . 
            . 3 d 3 . . 4 4 . . 4 4 d 4 . . 
            . . 3 5 3 4 5 5 4 4 d d 4 4 . . 
            . . 3 d 5 d 1 1 d 5 5 d 4 4 . . 
            . . 4 5 5 1 1 1 1 5 1 1 5 4 . . 
            . 4 5 5 5 5 1 1 5 1 1 1 d 4 4 . 
            . 4 d 5 1 1 5 5 5 1 1 1 5 5 4 . 
            . 4 4 5 1 1 5 5 5 5 5 d 5 5 4 . 
            . . 4 3 d 5 5 5 d 5 5 d d d 4 . 
            . 4 5 5 d 5 5 5 d d d 5 5 4 . . 
            . 4 5 5 d 3 5 d d 3 d 5 5 4 . . 
            . 4 4 d d 4 d d d 4 3 d d 4 . . 
            . . 4 5 4 4 4 4 4 4 4 4 4 . . . 
            . 4 5 4 . . 4 4 4 . . . 4 4 . . 
            . 4 4 . . . . . . . . . . 4 4 . 
            `, SpriteKind.aoe)
        aoe2.setPosition(otherSprite.x, otherSprite.y)
        sprites.setDataNumber(aoe2, "dmg", 3)
        explosion(aoe2, otherSprite)
    }
    sprites.destroy(otherSprite)
    pause(500)
})
let sentry: Sprite = null
let projectile2: Sprite = null
let pellet: Sprite = null
let nextlel: Sprite = null
let aoe2: Sprite = null
let mySprite2: Sprite = null
let scout: Sprite = null
let softlockpreventer = 0
let hitscanpro: Sprite = null
let sentrytargetrange = 0
let sentrytargetlist: Sprite[] = []
let sentryrangecount = 0
let sentrypellet: Sprite = null
let sentrycount = 0
let enemy_count = 0
let precision = 0
let _class = ""
let range: Sprite = null
let magee: Sprite = null
let engineer: Sprite = null
let mySprite: Sprite = null
let go2 = 0
scene.setBackgroundImage(img`
    ffffffffffffffffffffffffffffffffffffffffffffffc66cffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffff666666cfffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffc6666666fffffffffffffffffffffffffffffffffffffff666fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffff666666666ffffffffffffffffffffffffffffffffffff666666ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffff6666966668ffffffffffffffffffffffffffffffffff66666666fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffc66669666688fffffffffffffffffffffffffffffffff666666666ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffff666666669966668fffffffffffffffffffffffffffffffff6669966668fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffff666666666699666688ffffffffffffffffffffffc6cfffffff66699666688ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffff666666666666996666666cffffffffc6ccfffff666666666ffff66669666688ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffc666666669966669666666666fffc666666666f666666666666f66666696666668fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffc66666699999966699666666666f666666666666666666666666666666696666666fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffff666666999666666669969996666666666666666666666999996666666669966666668ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffc666669966666666669999999966666666999996666699996999666666999999996666ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffff66669966666666666699966699666666999999996666996666696666669999999966668fffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffff6666696666666666666996666699666699666669996669666666966666666696666666888ffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffff6666996666666666666696666669666996666666996669966666666666666696666666888ffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffc6669966669999999966696666669966966666666699666999666666666666696666668888ffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffff66669966666666669966696666669966966666666699666669999999666666699666888888ffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffff6666966666666666996669666666996696666866669966666666666999666669966688888fffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffff6666966666666666996669666666996696666666669966666666666699666669966688888fffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffff666699666666666699666996666699669966666669966666666666669966666996668888ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffff6666996666666699966699666669966999666669996669966666666996666699666888fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffff6666999999999999966699666669966699999999966666999999999996666699666888fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffc666669999966669966696666669666666999996666666669999999666666666666888fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffff666666666666669966666666666666666666666666666666666666666666666666888fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffff66666666666666966666666666666666666666666866666666666666686666666888fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffff8666666666666666666668666668866666666688886666666666666888666668888fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffff88666888666666666888886888888866668888888888666666888888866888888fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffff888888866666668888888888888888888888888888888888888888888888888fffffffffffffffffffffffffcffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffff8888888866888888888888888888888888888fffff88888888888ffff8888fffffffffffffffffffffff666666ffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffff888888888ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff66666666fffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffff88888ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff66666666fffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffff8666ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff666666668ffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffff666666fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff6669966688fffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffc66ccff66666666fffffffffffffffffffffffffffffffffffffc66cfffffffffffffffffffffffff66699666888ffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffff666666666666666666ffffffffffffffffffffffffffffffffffff666666ffffffffffffffffffffffff66699666888ffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffc66666666666666966668ffffffffffffffffffffffffffffffffff66666666fffffffffffffffffffffff66699666888ffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffc6666666666666669966668fffffffffffffffffffffffffffffffff666666668fffffc66ffffffffffffff66699666888ffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffff666669999996666669666688fffffffffffffffffffffffffffffffc666996666ff66666666cfffffffffff66699666888ffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffff6666699666699966669666688fffffffffffffffffffffffffffffffc666996666866666666666ffffffcc6666699666888ffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffff666696666666699666996666666ffffffffcc6cffffffffffcc6cffff6669966666666666666668f8666666666699666888ffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffff6666966666666666669966666666cfff666666666cffff66666666666666996666666699996666666666666666699666888ffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffff66669666666666666699666666666c8666666666666f6666666666666666996666666999999666666666666666699666888ffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffff666699666666666666696999966666666666666666666666666666666666996666669996669966666666999996699666688ffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffff66669996666666666699999996666666669999666666666999996666999999996699666666966666999999999699666688ffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffc666666699966666666699666699666666999999966666699999999666699999999699666666966666996666666699666688ffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffff66666666669999666666696666669666699966666996666996666699966666996666696666666966666996666666699666688ffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffff66666666666699996666696666669966696666666699669966666666966666996666696666669966666996666666699666688ffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffff666666666666666999666699666666966996666666669669666666666996666996666696666999666666996666666666666688ffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffff666696666666666669966699666666966966666666669669666666666696666996666696999966666666996666866666666888ffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffff666696666666666666996699666666966966668666669669666686666996666996666696666666666666696666886666666888ffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffff666699666666666666996699666666966996666666699669666666666996666996666699666666666666699666666666666688ffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffc66669966666666666996699666666966996666666999669966666669996666696666669666666666666699666666666666688ffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffff66666999666666669966699666666966699666669996666996666699966666696666669996666666666699666666699666688ffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffff6666669999999999666669666666966669999999966666699999999666666696666666699999999966669666666699966668ffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffc6666666666666666666696666669666669999966666666699999666666666666666666699999966666696666666996666888fffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffff666666666666666666666666666666666666666666666666666666668666666666666666666666666666666666666666888fffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffff86666666666666666666666666666666666666668666666666666688666666688866666666666666666668666666668888fffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffff8866666666668866666688666668666666666688886666666668888866666888886666666666686666688866666688888fffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffff888888888888888666888886888888666688888888886666888888888688888888888666888888868888888668888888fffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffff8888888888888888888888888888888888888888888888888888ff88888888ff8888888888888888888888888888ffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffff8888888fff88888888888888888888888ffffff88888888ffffff8888ffffff8888888888888888fff888888fffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffff1fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffff151ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffff115511fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffff15555551ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffff155551ffffffffffffffffffffffffffffffffffffffffffffffffffffffff9ffffffffffffffffffffffffffffffffffffffffffffff22ffffffffffffffffffffffff
    fffff2222fffffffffffffffff1551fffffff55fffffffffffffffffffffffffffffffffffffffffffffff9f99fffffffffffff66ffffffffffffffffffffffffffff2222ffffffffffffff79fffffff
    fffff2be2fffffffffa1fffff155551fffff5555fffffffffffffff27fffffffffffffffffffff9ffffff9ffff99ffffffffff9669fffffffffff66ffffffffffff22222222fffffffffff7769ffffff
    fffff2eb2ffffffff1aaafff155a3551fff555555fffffffffffff2761fffffffffffffffffff9ffffff9fffffff9ffffffff666666fffffffff9449ffffffffff4444444442fffffffff699776fffff
    fffff2222fffffffaaa1aafff113511fff555555555ffffffffff278be2ffffffffff9fffffff9fffff9fffffffffffffff669666696fffffff645546ffffffff44ffffffff42ffffff967799676ffff
    ffffffddfffffff1aa1aa1aaff15a1fff55ffffff55fffffffff278eec761ffffffff9ffffff9fffff9ffffffffffffffff69ffffff96ffff669455496fffffff44ffffffff42ffffff67ffffff99fff
    fff22222222fffaaffffffa1ff1a31ffffff1111fffffffffff27ffffff61fffffffff9fffff9fffff9fffffffffffffffffff9999fffffff69ffffff96ffffffffff9999fffffffffffff9999ffffff
    fff222bb222ffffff1111fffff1351fff1199dd9911fffffffffff22eeffffffffffff9ffff9ffffff99fffffffffffffff6fb1991bf6fffffff9999fffffffff6fbb1991bbf6ffffff6f669966f6fff
    fff22beeb22fff11bf44fb11ff15a1ffeed99dd99deefffffffff1fff1fffffffffffff9fff9ffffffff99ffffffffffff669669966966fff6fb1991bf6fffff669bbd99dbb966ffff6691b991b966ff
    fff22beeb22fff441fddf144ff1af1fffdddd44ddeefffffffe74ffddff4e8ffffffffff9ff9ffffffffff99fffffffffff6699999966fff669669966966fffff669999999966ffffff6dddd99966fff
    fff222bb222fff44dddddd44ff11f1ffffbb4444eebfbfbffffe7dddddde8fffffffffff9f9fffffffffffff99ffffffffff66999966fffff6699999966fffffff6669999666ffffffff6cc99966ffff
    fff22222222ffffcaa44aacfff44ffff55bb2ccbdccccccdffffe74444e8fff444fffffff99ffff9fffffffff9ffffffff66bbbbbddd66ffefd6999966ffffffff6669999666ffffbbbbbbbbddddddff
    fffbfffcffbffe4faaaaaafffffffbbbcccccccbdbbddbffff9cf888666fcc4ff5fffffff99fff99fffffffff9ffffffff69f9cccdddeefffebbbbbdddccffff66999999b9996cffbbbbbbbbdbbbddee
    fffbfffcffbff4dfaaaaaafffffffbbbccccccc44f4ddffff969f888666eee4ff5ffffffff9fffff999999999fffffffff99f9999f96eefffecccccdddccffff69999999c999c9cfff99c99cddddeeee
    fffbfffcffbff44fcc55ccfffffffbbfccfdb1ffffffffffff9bf995599fbb4ff5fffffffffffffffffffffffffffffffffff969696ffffffebbbbbdddccfffdddddddcdcbbcdbfccffcfc69b96ffefe
    fffbfffcffbffffffffffffffffffddffffdbffffffffffffffffffffffffff444fffffffffffffffffffffffffffffffffff6f6f6ffffffeffe696befccfffbbbbbbbcbccccbccffffff6f6b6ffffee
    fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffef6f6effffffdddddddcdcbbcdbcfffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    `)
Render.setViewMode(ViewMode.tilemapView)
pauseUntil(() => controller.A.isPressed())
game.splash("Game: Hey welcome to Ghost Shooter! Use A and D to turn! and", "Use w and d or up or down to move forward and backward.")
game.splash("Game: have fun jackson")
game.splash("Game: Use Space for the A button on the game thing, and use X For the B Button", "Move around and press space on one of the people in the lobby to learn about the class. and press X To select one.")
Render.setViewMode(ViewMode.raycastingView)
Render.getRenderSpriteInstance().setFlag(SpriteFlag.Invisible, false)
scene.setBackgroundColor(15)
tiles.setCurrentTilemap(tilemap`level`)
scene.setBackgroundImage(img`
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    `)
go2 = 0
mySprite = Render.getRenderSpriteVariable()
Render.moveWithController(4, 3, 0)
Render.setAttribute(Render.attribute.fov, 1.2)
engineer = sprites.create(assets.image`engineer`, SpriteKind.engi)
tiles.placeOnRandomTile(engineer, assets.tile`myTile1`)
magee = sprites.create(assets.image`mage`, SpriteKind.Mage)
tiles.placeOnRandomTile(magee, assets.tile`myTile3`)
range = sprites.create(assets.image`Ranger`, SpriteKind.ranger)
tiles.placeOnRandomTile(range, assets.tile`myTile2`)
_class = ""
let magecd = 2
let path = 0
precision = 0
let cd = 0
console.log("")
forever(function () {
    softlockpreventer += 1
    if (softlockpreventer == 90) {
        game.splash("SERVER: if stuck in wall or enemies stuck in wall press w, space and x to get them unstuck")
    }
    if (softlockpreventer == 120) {
        game.splash("SERVER: if game is broken you will progress in about 2 minutes")
        for (let index = 0; index <= sprites.allOfKind(SpriteKind.Enemy).length; index++) {
            tiles.placeOnRandomTile(sprites.allOfKind(SpriteKind.Enemy)[index], sprites.castle.tileGrass1)
        }
    }
    if (softlockpreventer == 240) {
        go2 += 1
        start(go2)
    }
    pause(1000)
})
forever(function () {
    if (go2 >= 1) {
        if (enemy_count <= 0) {
            for (let index13 = 0; index13 <= tiles.getTilesByType(assets.tile`myTile4`).length - 1; index13++) {
                tiles.setWallAt(tiles.getTilesByType(assets.tile`myTile4`)[index13], false)
                nextlel = sprites.create(img`
                    7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 
                    7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 
                    7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 
                    7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 
                    7 7 7 f f f 7 7 7 7 7 7 7 7 7 7 
                    7 7 7 f 7 f 7 7 7 7 7 7 7 7 7 7 
                    7 7 f f 7 7 7 7 7 f f f f 7 7 7 
                    7 7 f f f 7 7 7 7 f 7 7 f 7 7 7 
                    7 7 f 7 f f 7 7 7 f 7 f f 7 7 7 
                    7 7 f f f 7 7 7 7 f f 7 7 7 7 7 
                    7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 
                    7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 
                    7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 
                    7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 
                    7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 
                    7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 
                    `, SpriteKind.go)
                nextlel.setFlag(SpriteFlag.Invisible, true)
                sprites.destroyAllSpritesOfKind(SpriteKind.turret)
                sentrycount = 0
                tiles.placeOnTile(nextlel, tiles.getTilesByType(assets.tile`myTile4`)[index13])
            }
            dialogue(_class, "next stage")
            pauseUntil(() => enemy_count > 0)
        }
    }
})
/**
 * The Commander: 100 hp 2 phases 5 base contact damage                                  Moves:                                                            Rocket - Fire a(3) rocket(s) deals 10 direct damage and 5 aoe damage                                            Backup - Summon 3 random ghosts                                                 Missle strike - Launch a (2)missile from the tank that goes up and deals 25 damage.      
 * 
 * Phase 2 - 50hp
 * 
 * Death from above -
 * 
 * Pick 10 random tiles then fires 10 missiles at those tiles.
 * 
 * Machine gun -
 * 
 * fires 20 bullets at the player dealing 2 damage each
 */
forever(function () {
    if (controller.A.isPressed()) {
        if (_class == "Engineer") {
            if (info.score() != 0) {
                music.play(music.createSoundEffect(WaveShape.Noise, 575, 638, 255, 255, 100, SoundExpressionEffect.Vibrato, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
                if (Math.percentChance(95)) {
                    for (let index = 0; index < 6; index++) {
                        pellet = sprites.createProjectileFromSprite(assets.image`myImage`, Render.getRenderSpriteInstance(), Render.getAttribute(Render.attribute.dirX) * 90 + randint(-20, 20), Render.getAttribute(Render.attribute.dirY) * 90 + randint(-20, 20))
                        sprites.setDataNumber(pellet, "dmg", 1)
                        Render.setSpriteAttribute(pellet, RCSpriteAttribute.ZOffset, -3)
                    }
                } else {
                    for (let index = 0; index < 6; index++) {
                        pellet = sprites.createProjectileFromSprite(assets.image`myImage2`, Render.getRenderSpriteInstance(), Render.getAttribute(Render.attribute.dirX) * 90 + randint(-20, 20), Render.getAttribute(Render.attribute.dirY) * 90 + randint(-20, 20))
                        sprites.setDataNumber(pellet, "dmg", 3)
                        sprites.setDataNumber(pellet, "crit", 1)
                        Render.setSpriteAttribute(pellet, RCSpriteAttribute.ZOffset, -3)
                    }
                }
                info.changeScoreBy(-1)
                pause(600)
                sprites.destroyAllSpritesOfKind(SpriteKind.Projectile)
                pause(200)
            } else {
                info.setScore(6)
                pause(2000)
            }
        } else if (_class == "Ranger") {
            if (info.score() != 0) {
                music.play(music.createSoundEffect(WaveShape.Noise, 2530, 5000, 255, 133, 100, SoundExpressionEffect.Warble, InterpolationCurve.Curve), music.PlaybackMode.InBackground)
                projectile2 = sprites.createProjectileFromSprite(img`
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . 9 9 . . . . . . . 
                    . . . . . . 9 6 6 9 . . . . . . 
                    . . . . . . 9 6 6 9 . . . . . . 
                    . . . . . . . 9 9 . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    `, Render.getRenderSpriteInstance(), Render.getAttribute(Render.attribute.dirX) * 90, Render.getAttribute(Render.attribute.dirY) * 90)
                spriteutils.setVelocityAtAngle(projectile2, spriteutils.heading(projectile2), 120)
                projectile2.setPosition(Render.getRenderSpriteInstance().x, Render.getRenderSpriteInstance().y)
                sprites.setDataNumber(projectile2, "dmg", precision + 1)
                sprites.setDataNumber(projectile2, "protype", 2)
                projectile2.setFlag(SpriteFlag.DestroyOnWall, false)
                Render.setSpriteAttribute(projectile2, RCSpriteAttribute.ZOffset, -2)
                Render.jump(projectile2, 50, -180)
                info.changeScoreBy(-1)
                pause(800 - precision * 100)
            } else {
                info.setScore(20)
                pause(2000)
            }
        } else if (_class == "Mage") {
            if (info.score() > 0) {
                music.play(music.createSoundEffect(WaveShape.Square, 1, 5000, 255, 0, 500, SoundExpressionEffect.Warble, InterpolationCurve.Curve), music.PlaybackMode.InBackground)
                projectile2 = sprites.createProjectileFromSprite(assets.image`arcane`, Render.getRenderSpriteInstance(), Render.getAttribute(Render.attribute.dirX) * 90, Render.getAttribute(Render.attribute.dirY) * 90)
                sprites.setDataNumber(projectile2, "dmg", 7)
                magecd = 0
                info.changeScoreBy(-10)
                pause(1200)
            }
        }
    }
})
forever(function () {
    if (controller.B.isPressed()) {
        if (cd <= 0) {
            if (_class == "Engineer") {
                if (sentrycount != 1) {
                    game.showLongText("Engineer: Sentry Goin' Up!", DialogLayout.Bottom)
                    music.play(music.createSoundEffect(WaveShape.Noise, 2278, 5000, 0, 255, 500, SoundExpressionEffect.None, InterpolationCurve.Logarithmic), music.PlaybackMode.InBackground)
                    pause(1000)
                    for (let index = 0; index < 2; index++) {
                        music.play(music.createSoundEffect(WaveShape.Noise, 3350, 3098, 255, 255, 100, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
                        pause(100)
                    }
                    pause(500)
                    music.play(music.createSoundEffect(WaveShape.Sine, 2940, 3098, 174, 255, 1000, SoundExpressionEffect.Warble, InterpolationCurve.Logarithmic), music.PlaybackMode.InBackground)
                    sentry = sprites.create(assets.image`sentry`, SpriteKind.turret)
                    sentry.setPosition(mySprite.x, mySprite.y)
                    sentrycount += 1
                    cd = 15000
                }
            } else if (_class == "Ranger") {
                music.play(music.createSoundEffect(WaveShape.Noise, 5000, 4800, 255, 255, 100, SoundExpressionEffect.Warble, InterpolationCurve.Logarithmic), music.PlaybackMode.InBackground)
                projectile2 = sprites.createProjectileFromSprite(img`
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . 2 2 . . . . . . . 
                    . . . . . . 2 4 4 2 . . . . . . 
                    . . . . . 2 4 5 2 4 2 . . . . . 
                    . . . . . 2 4 2 5 4 2 . . . . . 
                    . . . . . . 2 4 4 2 . . . . . . 
                    . . . . . . . 2 2 . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    `, Render.getRenderSpriteInstance(), Render.getAttribute(Render.attribute.dirX) * 90, Render.getAttribute(Render.attribute.dirY) * 90)
                spriteutils.setVelocityAtAngle(projectile2, spriteutils.heading(projectile2), 190)
                projectile2.setPosition(Render.getRenderSpriteInstance().x, Render.getRenderSpriteInstance().y)
                sprites.setDataNumber(projectile2, "dmg", 5)
                sprites.setDataNumber(projectile2, "protype", 3)
                Render.setSpriteAttribute(projectile2, RCSpriteAttribute.ZOffset, -2)
                Render.jump(projectile2, 20, -100)
                sprites.setDataNumber(projectile2, "type", 1)
                cd = 9000
            } else if (_class == "Mage") {
                if (info.score() > 25) {
                    music.play(music.createSoundEffect(WaveShape.Sawtooth, 1300, 5000, 85, 255, 200, SoundExpressionEffect.Tremolo, InterpolationCurve.Logarithmic), music.PlaybackMode.InBackground)
                    projectile2 = sprites.createProjectileFromSprite(assets.image`arcane0`, Render.getRenderSpriteInstance(), Render.getAttribute(Render.attribute.dirX) * 90, Render.getAttribute(Render.attribute.dirY) * 90)
                    sprites.setDataNumber(projectile2, "dmg", 12)
                    sprites.setDataString(projectile2, "effect", "fire")
                    sprites.setDataNumber(projectile2, "effectdmg", 2)
                    sprites.setDataNumber(projectile2, "effectdur", 5)
                    info.changeScoreBy(-25)
                    cd = 3000
                }
            }
        }
    }
})
forever(function () {
    if (cd > 0) {
        pause(500)
        cd += -500
    }
})
forever(function () {
    if (_class == "Mage") {
        if (info.score() < 100) {
            info.changeScoreBy(magecd)
            pause(500)
        } else {
            info.setScore(100)
        }
    }
})
forever(function () {
    if (_class == "Mage") {
        if (magecd < 8) {
            magecd += 1 + magecd / 8
            pause(500)
        }
    }
})
forever(function () {
    console.logValue("enemy", enemy_count)
})
