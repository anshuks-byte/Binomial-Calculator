let nInput = document.querySelector("#n");
let xInput = document.querySelector("#x");
let pInput = document.querySelector("#p");

let btn = document.querySelector("#btn");
btn.addEventListener('click',function(e){

 e.preventDefault(); 
let n = parseInt(nInput.value);
let x = parseInt(xInput.value);
let p = parseFloat(pInput.value);  
// for pmf output
let ans1 = pmf( n, p, x);
let PMF = document.querySelector("#pmf");
PMF.textContent=`${ans1.toFixed(4)}` ;

// for cdf output 1
let ans2=0.0;
for(let i=0;i<=x;++i){
    ans2 = ans2+ pmf( n, p, i);
}
let CDFend = document.querySelector("#cdfend");
CDFend.textContent=`${ans2.toFixed(4)}` ;

// for cdf output 2
let CDFNend = document.querySelector("#cdfNend");
let ans3=ans2-ans1;
CDFNend.textContent=`${ans3.toFixed(4)}` ;

})

//for PMF
function pmf( n, p, x)
{
	let pmf;
	pmf = ncr(n,x)*Math.pow(p,x)*Math.pow((1-p),(n-x));
	return pmf;
}
//for ncr
function ncr( n, x)
{
	let res;
	res = fact(n)/( fact(n-x)*fact(x) );
	return res;
}
// for factorial
function fact(a)
{
	let res=1;
	while(a>0)
	{
		res*=a;
		a--;
	}
	return res;
}


