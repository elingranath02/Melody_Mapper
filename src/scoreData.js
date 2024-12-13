export function calculateScore(distance, gameMode){

    if(gameMode === 1){
        if(distance < 20){
            return 5000;
        } else if(distance < 100){
            return 4800;
        } else if(distance < 300){
            return 4500;
        } else if(distance < 1000){
            return 4000;
        } else if(distance < 2000){
            return 3500;
        } else if(distance < 5000){
            return 1500;
        } else if(distance < 7000){
            return 1000;
        } else if(distance < 10000){
            return 500;
        } else if(distance < 13000){
            return 300;
        } else if(distance < 17000){
            return 100;
        } else if(distance < 20000){
            return 50;
        } else return 1;
    }
    else if(gameMode === 2){
        if(distance < 20){
            return 5000;
        } else if(distance < 2){
            return 4800;
        } else if(distance < 10){
            return 4500;
        } else if(distance < 30){
            return 4000;
        } else if(distance < 60){
            return 3500;
        } else if(distance < 100){
            return 1500;
        } else if(distance < 7000){
            return 1000;
        } else if(distance < 10000){
            return 500;
        } else if(distance < 13000){
            return 300;
        } else if(distance < 17000){
            return 100;
        } else if(distance < 20000){
            return 50;
        } else return 1;
    }else{
        if(distance < 20){
            return 5000;
        } else if(distance < 100){
            return 4800;
        } else if(distance < 300){
            return 4500;
        } else if(distance < 1000){
            return 4000;
        } else if(distance < 2000){
            return 3500;
        } else if(distance < 5000){
            return 1500;
        } else if(distance < 7000){
            return 1000;
        } else if(distance < 10000){
            return 500;
        } else if(distance < 13000){
            return 300;
        } else if(distance < 17000){
            return 100;
        } else if(distance < 20000){
            return 50;
        } else return 1;
    }
}