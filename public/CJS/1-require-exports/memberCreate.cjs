const memberDataService = require('./memberDataService.cjs'); // 가져오기

function createMember(name, email, address) { // 함수 생성
  const member = { name: name, email: email, address: address};
  memberDataService.sendEmail(member);
  return member;
}

module.exports = {createMember}; // 내보내기 
