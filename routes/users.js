var express = require('express');
var router = express.Router();

/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('respond with a resource');
});

// 클라이언트에서 서버측에 요청하는 방법 = GET(조회), POST(등록), PUT(수정), DELETE(삭제)
// 1) get 메서드의 두번째 파라미터에는 요청 객체, 응답 객체, 미들웨어 연결
//    - 요청 객체: 주로 사용자가 입력한 값을 서버에서 요청할 때
//             : sender 메서드와 render 메서드 제공함  
//                -> send: 파라미터에 있는 문자열 출력 / render: 회면 출력                 
//    - 응답 객체: 주로 mimetype 설정, 응답 페이지 요청
// 마이페이지
router.get('/mypage', function(req, res, next) 
{
  // res.send('respond with a resource');
  res.render('index', {title: '마이페이지', pageName: 'pages/users/mypage.ejs'})
});

//회원정보 수정
router.get('/memberUpdate', function(req, res, next) {
  res.render('index', {title: '회원정보수정', pageName: 'pages/users/memberUpdate.ejs'})
});

//장바구니
router.get('/cart', function(req, res, next) {
  res.render('index', {title: '장바구니', pageName: 'pages/users/cart.ejs'})
});

module.exports = router;
