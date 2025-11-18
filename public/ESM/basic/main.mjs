import { createMember } from "./memberService.mjs";

const member = createMember("레이");
console.log(`생성된 회원은 ${member.name}`); // result: 생성된 회원은 레이