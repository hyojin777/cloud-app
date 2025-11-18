## submit 이수
1. submit 정의
  - HMTL <form> 태그 버튼을 클릭하거나 엔터를 누르면 자동응로 서버로 요청을 전송함

```html example
<form action="/login" method="get">
  <input>
    <button>로그인</button>
</form>

-> 버튼 클릭 시 브라우저가 action="/login" 주소로 데이터 전송
-> 3000 -> 8000
-> 페이지가 새로고침 되거나 이동


2. submit 이슈
  - 버튼 클릭 시 화면이 새로고침되거나 페이지 사라지는 현상
  - = submit 이벤트 먼저 발생하여 데이터 잊어지는 현상
  - ex.. form 태그 내부에 버튼 생성 & 클릭(submit) -> 리엑트 리렌더링 발생으로 문제 발생
  - ex.. javascript로 입력 값 처리하기 전에 데이터 사리지는 문제 발생
  - ex.. ajax로 요청을 보내는데 페이지 전체 reload 문제 발생(SPA)
  - ex.. React/Vue에서 form 사용 시 이벤트 미적용 및 새로고침 문제 발생
  - ex.. 화면이 SPA에서 SSR로 갑자기 이동되는 문제 발생

3. 이슈 해결 방안
  - 첫번째.. form의 기본 submit 이벤트 막기 : event.preventDefault();
  - 두번째.. type 변경('submit' -> 'button')
  - 세번째.. 태그 생성 = form 태그 미사용(SPA 방식)