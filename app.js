// Enemy Planes 
const plane1 = document.querySelector('.fighter1');
const plane2 = document.querySelector('.fighter2');
const plane3 = document.querySelector('.fighter3');
const plane4 = document.querySelector('.fighter4');


// Sound 
const shootSound = new Audio('./Music/shoot.wav');
const stoneImpactSound = new Audio('./Music/stoneImpact.mp3');


//   My Plane
const MyPlane = document.querySelector('.mc');
const life = document.querySelector('.life');
const gameOverPanel = document.querySelector('.game-over-panel');
const showScore = document.querySelector('.score');
const resetGameBtn = document.querySelector('.reset-game');
const allStones = document.querySelectorAll('.stone');
const parentGameContainer = document.querySelector('.main-game');



// Moving Stones
let _stone1Elements = document.querySelector('.stone1');
let _stone2Elements = document.querySelector('.stone2');
let _stone3Elements = document.querySelector('.stone3');
let _stone4Elements = document.querySelector('.stone4');
let _stone5Elements = document.querySelector('.stone5');

// Bullets Array
let bulletArray = [];



// Plane Direction
let xDirection = 400;
let yDirection = 400;


// Stone Variables
let stone1 = -1300;
let stone2 = -500;
let stone3 = -250;
let stone4 = -2050;
let stone5 = -450;
let rotateStone = 0;

// Other Variables
let MyBullets = 10;
let health = 100;
let damage = 0;
let bulletXAxis = 0;
let bulletYAxis = 0;
let bulletSpeedController = 0;


// Ids
let checkUserLifeIdByFrame;
let stoneMovementStopId;


document.addEventListener('keydown', MyPlaneMovementsThroughKeys);

function MyPlaneMovementsThroughKeys(e) {
    if (e.key === "ArrowLeft") {
        xDirection -= 10;
        if (xDirection <= 0) {
            xDirection = 0;
        }
        MyPlane.style.setProperty('--mcX', `${xDirection}px`);
    }

    if (e.key === "ArrowRight") {
        xDirection += 10;
        if (xDirection >= 900) {
            xDirection = 900;
        }
        MyPlane.style.setProperty('--mcX', `${xDirection}px`);

    }
    if (e.key === "ArrowUp") {
        yDirection -= 10;
        if (yDirection <= 0) {
            yDirection = 0;
        }
        MyPlane.style.setProperty('--mcY', `${yDirection}px`);
    }

    if (e.key === "ArrowDown") {
        yDirection += 10;
        if (yDirection >= 460) {
            yDirection = 460;
        }
        MyPlane.style.setProperty('--mcY', `${yDirection}px`);
    }
    
}




function meteorois(ctime) {
    stone1 += 2;
    stone2 += 2;
    stone3 += 2;
    stone4 += 2;
    stone5 += 2;
    rotateStone += 5;

    _stone1Elements.style.setProperty('--stone1Y', `${stone1}px`);
    _stone1Elements.style.setProperty('--rotateStone', `${rotateStone}deg`);


    _stone2Elements.style.setProperty('--stone2Y', `${stone2}px`);
    _stone2Elements.style.setProperty('--rotateStone', `${rotateStone}deg`);

    _stone3Elements.style.setProperty('--stone3Y', `${stone3}px`);
    _stone3Elements.style.setProperty('--rotateStone', `${rotateStone}deg`);

    _stone4Elements.style.setProperty('--stone4Y', `${stone4}px`);
    _stone4Elements.style.setProperty('--rotateStone', `${rotateStone}deg`);

    _stone5Elements.style.setProperty('--stone5Y', `${stone5}px`);
    _stone5Elements.style.setProperty('--rotateStone', `${rotateStone}deg`);

    resetMeteorite();
    stoneMovementStopId = requestAnimationFrame(meteorois);
}

meteorois();



function resetMeteorite() {
    if (stone1 === 1000) {
        _stone1Elements.classList.add('hid-stones');
        stone1 = -1000;
        setTimeout(() => _stone1Elements.classList.remove('hid-stones'), 200);
    }
    if (stone2 === 800) {
        _stone2Elements.classList.add('hid-stones');
        stone2 = -2000
        setTimeout(() => _stone2Elements.classList.remove('hid-stones'), 200);
    }
    if (stone3 === 900) {
        _stone3Elements.classList.add('hid-stones');
        stone3 = -2000
        setTimeout(() => _stone3Elements.classList.remove('hid-stones'), 200);
    }
    if (stone4 === 1800) {
        _stone4Elements.classList.add('hid-stones');
        stone4 = -400
        setTimeout(() => _stone4Elements.classList.remove('hid-stones'), 200);
    }
    if (stone5 === 1200) {
        _stone5Elements.classList.add('hid-stones');
        stone5 = -120;
        setTimeout(() => _stone5Elements.classList.remove('hid-stones'), 200);
    }
}



function MyFighterJetPositionTractor() {

    const myJet = MyPlane.getBoundingClientRect();

    console.log(myJet);
    // console.log(myJet.left);
    // console.log(myJet.right);
    let leftPosition = myJet.left;
    let rightPosition = myJet.right;
    // bulletsPosition(leftPosition, rightPosition);
    // console.log(myJet.left);
    // console.log(myJet.left);
    // requestAnimationFrame(MyFighterJetPositionTractor);

}

// setInterval(MyFighterJetPositionTractor, 10000);



let interval = 400;
let lastTime = 0;

function checkUserLife(ctime) {

    if (ctime - lastTime > interval) {
        // health -= damage;

        // console.log(health);

        if (health < 20) {
            life.classList.add('danger');
        }

        if (health < 0) {
            cancelAnimationFrame(stoneMovementStopId);
            cancelAnimationFrame(checkUserLifeIdByFrame);
            document.removeEventListener('keydown', MyPlaneMovementsThroughKeys);
            gameOverPanel.style.visibility = "visible";

            // Game Over Logic.
            return;

        } else {
            life.style.setProperty('--life-health', `${health}%`);
        }

        lastTime = ctime;
    }
    stoneCollisionWithJet();
    checkUserLifeIdByFrame = requestAnimationFrame(checkUserLife);
}


checkUserLife();



// Restart The Game
resetGameBtn.addEventListener('click', () => {
    location.reload();
});



// function myPlaneShootBullets(){

//     let bullet = document.createElement('img');
//     bullet.classList.add('My-bullet');

// }



// 120 400 600 750 900

function stoneCollisionWithJet() {
    const jet = MyPlane.getBoundingClientRect();
    allStones.forEach(stone => {
        const st = stone.getBoundingClientRect();

        if (jet.left < st.right &&
            jet.right > st.left &&
            jet.top < st.bottom &&
            jet.bottom > st.top) {
            stoneImpactSound.play();
            health -= 1;
            changeOpacityOnHit();
        }
    });
}


function changeOpacityOnHit() {

    setTimeout(() => {
        MyPlane.style.opacity = "0.1";

    }, 20);
    setTimeout(() => {
        MyPlane.style.opacity = "0.3";

    }, 50);

    setTimeout(() => {
        MyPlane.style.opacity = "0.3";

    }, 70);

    setTimeout(() => {
        MyPlane.style.opacity = "0.7";
    }, 90);

    setTimeout(() => {
        MyPlane.style.opacity = "1";
    }, 100);
}


function createBulletAndFire(){
    const bullet = document.createElement('img');
    bullet.src = "./img/Blue.png";
    bullet.classList.add('My-bullet');
    bullet.style.left = xDirection + "px";
    bullet.style.top = yDirection + "px";

    parentGameContainer.appendChild(bullet);

    bulletArray.push({
        element : bullet,
        x : xDirection,
        y : yDirection
    });
}

// bullet Ki position ko Update karny ky liye 


function updateBullets() {
    for (let i = bulletArray.length -1; i >= 0; i--) {
        // 
        let eachBulletInArray = bulletArray[i];

        eachBulletInArray.y -= 30;
        eachBulletInArray.element.style.top = eachBulletInArray.y + "px";

        if (eachBulletInArray.y < 0) {
            eachBulletInArray.element.remove();
            bulletArray.splice(i, 1);
            console.log("Bullet Element Deleted!"); 
        }
    }
    bulletSpeedController += 10;
    
    if (bulletSpeedController > 200) {
        bulletSpeedController = 0;
        createBulletAndFire();
    }
    requestAnimationFrame(updateBullets);
}

// requestAnimationFrame(updateBullets);


// fighter Plane 1
let fighter1Xaxis = 0;
let fighter1Yaxis = 0;


// Enemy plane Movements
const EnemyPlaneMovementsfunc = () => {

    plane1.style.setProperty('--fighter1X', `${fighter1Xaxis}px`);
    plane1.style.setProperty('--fighter1Y', `${fighter1Yaxis}px`);
    
    if (fighter1Xaxis < 150) {
        // fighter1Xaxis += 10;
        // fighter1Yaxis += 10;
    } else {
        fighter1Xaxis -= 10;
        fighter1Yaxis -= 10;
    }

    console.log(fighter1Xaxis, fighter1Yaxis);
}


// setInterval(EnemyPlaneMovementsfunc, 100);