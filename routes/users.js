var express = require('express');
var router = express.Router();

/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('respond with a resource');
});

// 클라이언트에서 서버측에 요청하는 방법 = GET(조회), POST(등록), PUT(수정), DELETE(삭제)
// 1-1) get 메서드의 1번째 파라미터에는 endpoint 연결
// 1-2) get 메서드의 2번째 파라미터에는 요청 객체, 응답 객체, 미들웨어 연결
//    - 요청 객체: 주로 사용자가 입력한 값을 서버에서 요청할 때 sender 메서드와 render 메서드 제공함 
//                -> send: 파라미터에 있는 문자열 출력 / render: 회면 출력                 
//    - 응답 객체: 주로 mimetype 설정, 응답 페이지 요청

// 마이페이지
// http://localhost:3000/users/mypage -> 경로 설정 확인은 app.js에서 확인 가능하다.
router.get('/mypage', function(req, res, next) 
{
  // res.send('respond with a resource');
  res.render('index', {title: '마이페이지', pageName: 'pages/users/mypage.ejs'})
});

//회원정보 수정
// http://localhost:3000/users/memberUpdate
router.get('/memberUpdate', function(req, res, next) {
  res.render('index', {title: '회원정보수정', pageName: 'pages/users/memberUpdate.ejs'})
});

//장바구니
// http://localhost:3000/users/cart
router.get('/cart', function(req, res, next) {
  res.render('index', {title: '장바구니', pageName: 'pages/users/cart.ejs'})
});

//회원가입
// http://localhost:3000/users/join
router.get('/join', function(req, res, next) {
  res.render('index', {title: '회원가입', pageName: 'pages/users/join.ejs'})
});

//테스트 --무시바람--
router.post('/join2', function(req, res, next) {
  // 
  res.send('post요청 테스트');
});
module.exports = router;
