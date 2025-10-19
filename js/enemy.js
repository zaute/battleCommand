var enemyArmyVertical = [{ x: 0, y: 0 }, { x: 25, y: 0 }, { x: 50, y: 0 }, { x: 75, y: 0 },
        { x: 0, y: 25 }, { x: 25, y: 25 }, { x: 50, y: 25 }, { x: 75, y: 25 },
        { x: 0, y: 50 }, { x: 25, y: 50 }, { x: 50, y: 50 }, { x: 75, y: 50 },
        { x: 0, y: 75 }, { x: 25, y: 75 }, { x: 50, y: 75 }, { x: 75, y: 75 },
        { x: 0, y: 100 }, { x: 25, y: 100 }, { x: 50, y: 100 }, { x: 75, y: 100 }
];
var enemyArmyHorizontal = [{ x: 0, y: 0 }, { x: 25, y: 0 }, { x: 50, y: 0 }, { x: 75, y: 0 }, { x: 100, y: 0 }, 
        { x: 0, y: 25 }, { x: 25, y: 25 }, { x: 50, y: 25 }, { x: 75, y: 25 }, { x: 100, y: 25 }, 
        { x: 0, y: 50 }, { x: 25, y: 50 }, { x: 50, y: 50 }, { x: 75, y: 50 }, { x: 100, y: 50 }, 
        { x: 0, y: 75 }, { x: 25, y: 75 }, { x: 50, y: 75 }, { x: 75, y: 75 }, { x: 100, y: 75 }
];

function createEnemies() {
    /*
            for (var i = 0; i < numberOfEnemies; i++)
            {
                var enemy = enemies.create(enemyPositions[i].x, enemyPositions[i].y, 'enemy');
                enemy.body.velocity.x = Math.random()*100;
                enemy.body.velocity.y = Math.random()*100;			
            }
    */
    // enemy soldiers
    enemies = game.add.group();
    enemies.enableBody = true;
    enemies.physicsBodyType = Phaser.Physics.ARCADE;
    for (var i = 0; i < 80; i++) {
        var enemy = enemies.create(Math.random() * mapWidth, mapHeight * Math.random() - 500, 'enemy');
        enemy.body.velocity.x = Math.random() * 50;
        enemy.body.velocity.y = Math.random() * 50;
        enemy.anchor.set(0.5);
        enemy.rotation = game.physics.arcade.angleBetween(enemy, player);
        enemy.fireRate = enemyFireRate;
        enemy.lastFiredTime = 0;
        enemy.name = 'single';
    }

    // enemy army 1
    for (var i = 0; i < enemyArmyVertical.length; i++) {
        var enemy = enemies.create(50 + enemyArmyVertical[i].x, 9000 + enemyArmyVertical[i].y, 'enemy');
        enemy.anchor.set(0.5);
        enemy.rotation = game.physics.arcade.angleBetween(enemy, player);
        enemy.fireRate = enemyFireRate;
        enemy.lastFiredTime = 0;
        enemy.name = 'army';
    }

    // enemy army 2
    for (var i = 0; i < enemyArmyHorizontal.length; i++) {
        var enemy = enemies.create(200 + enemyArmyHorizontal[i].x, 7000 + enemyArmyHorizontal[i].y, 'enemy');
        enemy.anchor.set(0.5);
        enemy.rotation = game.physics.arcade.angleBetween(enemy, player);
        enemy.fireRate = enemyFireRate;
        enemy.lastFiredTime = 0;
        enemy.name = 'army';
    }

    // enemy army 3
    for (var i = 0; i < enemyArmyVertical.length; i++) {
        var enemy = enemies.create(450 + enemyArmyVertical[i].x, 5000 + enemyArmyVertical[i].y, 'enemy');
        enemy.anchor.set(0.5);
        enemy.rotation = game.physics.arcade.angleBetween(enemy, player);
        enemy.fireRate = enemyFireRate;
        enemy.lastFiredTime = 0;
        enemy.name = 'army';
    }

    // enemy army 4
    for (var i = 0; i < enemyArmyHorizontal.length; i++) {
        var enemy = enemies.create(50 + enemyArmyHorizontal[i].x, 3000 + enemyArmyHorizontal[i].y, 'enemy');
        enemy.anchor.set(0.5);
        enemy.rotation = game.physics.arcade.angleBetween(enemy, player);
        enemy.fireRate = enemyFireRate;
        enemy.lastFiredTime = 0;
        enemy.name = 'army';
    }

    // enemy army 5
    for (var i = 0; i < enemyArmyHorizontal.length; i++) {
        var enemy = enemies.create(50 + enemyArmyHorizontal[i].x, 1000 + enemyArmyHorizontal[i].y, 'enemy');
        enemy.anchor.set(0.5);
        enemy.rotation = game.physics.arcade.angleBetween(enemy, player);
        enemy.fireRate = enemyFireRate;
        enemy.lastFiredTime = 0;
        enemy.name = 'army';
    }



    //gun nests
    gunNestEnemies = game.add.group();
    gunNestEnemies.enableBody = true;
    gunNestEnemies.physicsBodyType = Phaser.Physics.ARCADE;
    gunNests = game.add.group();
    gunNests.enableBody = true;
    gunNests.physicsBodyType = Phaser.Physics.ARCADE;
    for (var i = 0; i < gunNestPositions.length; i++) {
        var gunNest = gunNests.create(gunNestPositions[i].x, gunNestPositions[i].y, 'gunNest');

        // add enemy in nest
        var gunNestEnemy = gunNestEnemies.create(gunNestPositions[i].x + 26, gunNestPositions[i].y + 8, 'gunNestEnemy');
        gunNestEnemy.anchor.set(0.5);
        gunNestEnemy.rotation = game.physics.arcade.angleBetween(gunNestEnemy, player);
        gunNestEnemy.fireRate = enemyGunNestFireRate;
        gunNestEnemy.lastFiredTime = 0;
        gunNestEnemy.name = 'gunNestEnemy';
    }
}

function moveEnemies() {
    enemyTurn++;
    enemies.forEachAlive(function (enemy) {
        if (enemyTurn == 100) {
            // turn enemy 180
            enemy.body.velocity.x = -enemy.body.velocity.x;
            enemy.body.velocity.y = -enemy.body.velocity.y;
        }
    });
    if (enemyTurn == 100) enemyTurn = 0;
}

function fireEnemy() {
    enemies.forEachAlive(function (enemy) {        
        if (game.physics.arcade.distanceBetween(enemy, player) < 300) {
            if (enemy.lastFiredTime + enemy.fireRate < game.time.now) {
                enemy.lastFiredTime = game.time.now;
                var enemyBullet = enemyBullets.getFirstDead();
                enemyBullet.reset(enemy.x, enemy.y);
                enemyBullet.rotation = this.game.physics.arcade.moveToObject(enemyBullet, this.player, enemyBulletSpeed);
            }

            enemy.rotation = game.physics.arcade.angleBetween(enemy, player);
            if (enemy.name != 'gunNest' && game.physics.arcade.distanceBetween(enemy, player) < 300) {
                game.physics.arcade.moveToXY(enemy, player.x, player.y, enemySpeed);
            }
        }
    });

    gunNestEnemies.forEachAlive(function (gunNestEnemy) {
        if (game.physics.arcade.distanceBetween(gunNestEnemy, player) < 400) {
            if (gunNestEnemy.lastFiredTime + gunNestEnemy.fireRate < game.time.now) {
                gunNestEnemy.lastFiredTime = game.time.now;
                var gunNestBullet = gunNestBullets.getFirstDead();
                gunNestBullet.reset(gunNestEnemy.x, gunNestEnemy.y);
                gunNestBullet.rotation = this.game.physics.arcade.moveToObject(gunNestBullet, this.player, enemyBulletSpeed);
            }            
        }
    });
}



function killEnemy(enemy) {
    var blood = game.add.sprite(enemy.x, enemy.y, 'blood');
    blood.scale.set(0.5, 0.5);
    blood.anchor.set(0.5);
    enemy.kill();
    enemyKillCount++;
    renderScore();
}

function dieEnemy(bullet, enemy) {
    bullet.kill();
    killEnemy(enemy);
}

function dieEnemyRpg(rpg, enemy) {
    killEnemy(enemy);
    rpg.kill();
    for (var i = 0; i < 10; i++) {
        var randX = Math.random() * 100 - 50;
        var randY = Math.random() * 100 - 50;
        var speed = Math.random() * 30 + 1;

        var explosion = explosions.getFirstDead();
        explosion.reset(enemy.x - randX, enemy.y - randY);
        explosion.animations.add('boom');
        explosion.animations.play('boom', speed, false, true);
    }
}