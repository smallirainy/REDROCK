//js是弱数据的语言
//相比之下java是强数据的语言
//弱数据语言的变量可以随时改变类型
//强数据语言的变量一旦定义了类型就不能改变类型
//js是动态类型语言
//java是静态类型语言


/**
 * 不是故意不模块化的----\ ( T nT) /----
 *                         /   \
 */

let doms = {
    // 轮播的容器（移动的是容器而不是单个封面）
    songsCovers: document.querySelectorAll('.songsGround1 > .songsCover'),
    // 指示器的所有项（用于通过索引激活）
    indicators1: document.querySelectorAll('.indicator1 span')
};
let currentIndex = 0;
/**
 * 移动轮播图到第几个板块
 * @param {Number} index 板块的索引 
 *  
 */

function moveTo(index) {
    currentIndex = index;
    for(let i = 0; i < doms.songsCovers.length; i++) {
        doms.songsCovers[i].style.transform = `translateX(-${index}00%)`;
    }
    
    
    // 去掉当前选中的指示器
    let active = document.querySelector('.indicator1 span.active');
    active.classList.remove('active');
   //添加样式给下一个
    doms.indicators1[index].classList.add('active');
    
}

doms.indicators1.forEach(function(item, i) {
    item.onclick = function() {
        moveTo(i);
    };
    });

// 左右按钮控制
const prevBtn = document.getElementById('prev1');
const nextBtn = document.getElementById('next1');
const total = doms.songsCovers.length;
if (prevBtn) {
    prevBtn.addEventListener('click', function() {
        currentIndex = (currentIndex - 1 + total) % total;
        moveTo(currentIndex);
    });
}
if (nextBtn) {
    nextBtn.addEventListener('click', function() {
        currentIndex = (currentIndex + 1) % total;
        moveTo(currentIndex);
    });
}

let doms2 = {
    // 轮播的容器（移动的是容器而不是单个封面）
    songsCovers: document.querySelectorAll('.songsGround2 > .songsCover'),
    // 指示器的所有项（用于通过索引激活）
    indicators1: document.querySelectorAll('.indicator2 span')
};
let currentIndex2 = 0;
/**
 * 移动轮播图到第几个板块
 * @param {Number} index 板块的索引 
 *  
 */

function moveTo2(index) {
    currentIndex2 = index;
    for(let i = 0; i < doms2.songsCovers.length; i++) {
        doms2.songsCovers[i].style.transform = `translateX(-${index}00%)`;
    }
    
    
    // 去掉当前选中的指示器
    let active = document.querySelector('.indicator2 span.active');
    active.classList.remove('active');
   //添加样式给下一个
    doms2.indicators1[index].classList.add('active');
    
}

doms2.indicators1.forEach(function(item, i) {
    item.onclick = function() {
        moveTo2(i);
    };
    });

    
// 左右按钮控制
const prevBtn2 = document.getElementById('prev2');
const nextBtn2 = document.getElementById('next2');
const total2 = doms2.songsCovers.length;
if (prevBtn2) {
    prevBtn2.addEventListener('click', function() {
        currentIndex2 = (currentIndex2 - 1 + total2) % total2;
        moveTo2(currentIndex2);
    });
}
if (nextBtn2) {
    nextBtn2.addEventListener('click', function() {
        currentIndex2 = (currentIndex2 + 1) % total2;
        moveTo2(currentIndex2);
    });
}
