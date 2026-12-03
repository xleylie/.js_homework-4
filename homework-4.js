console.log('Старт! Файл подключён ✅');

class Card{
    #balance;
    static FEE=0.01;
    static count=0;

    constructor(owner, balance = 0){
        this.owner=owner;
        this.#balance=balance;
        this.history=[];
        Card.count++;
    }
    get balance(){
        return this.#balance;
    }
    info(){
        return `💳 ${this.owner}: ${this.balance} AZN`;
    }
    deposit(sum){
        if(sum <= 0){
            return '❌ Сумма должна быть больше 0';
        }
        this.#balance+=sum;
        this.history.push(`+${sum}`);
        return `+${sum} AZN -> ${this.info()}`;
    }
    pay(sum, shop){
        if(sum <= 0){
            return '❌ Сумма должна быть больше 0';
        }
        if(this.#balance>=sum){
            this.#balance-=sum;
            this.history.push(`-${sum} ${shop}`);
            return `✅ ${shop} -${sum} AZN, осталось ${this.balance}`;
        } else{
            return `❌ ${shop}: не хватает ${sum - this.balance} AZN`;
        }
    }
    printHistory(){
        this.history.forEach((item, i)=>{console.log(`${i + 1}. ${item}`);});
    }
    transfer(to, sum){
        if(sum<=0){
            return '❌ Сумма должна быть больше 0';
        }
        const fee=Math.round(sum*Card.FEE*100)/100;
        const total=sum+fee;
        if(this.#balance<total){
            const lack=Math.round((total-this.#balance)*100)/100;
            return `❌ Перевод ${to.owner}: не хватает ${lack} AZN`;
        }
        this.#balance-=total;
        to.#balance+=sum;
        return `🔄 ${this.owner} -> ${to.owner}: ${sum} AZN (комиссия ${fee})`;
    }
    static richest(cards){
        return cards.reduce((max, c)=>(c.balance>max.balance ? c : max));
    }
}



// ✅ Проверка базового (шаги 1–3): уберите // и запустите
const card = new Card('Аня', 50);
console.log(card.info());
console.log(card.deposit(20));
console.log(card.pay(15, 'Bazarstore'));
console.log(card.pay(100, 'Bravo'));

// ✅ Проверка среднего (шаги 4–6)
card.balance = 1000000;
console.log(card.balance);
console.log(card.deposit(-5));
card.printHistory();

// ✅ Проверка продвинутого (шаги 7–8)
const vova = new Card('Вова', 10);
console.log(card.transfer(vova, 30));
console.log(card.transfer(vova, 500));
console.log(vova.info());
console.log(`Богаче всех: ${Card.richest([card, vova]).owner}, карт: ${Card.count}`);