## 📋 변경 사항 (Changes)

<!-- 이 PR에서 변경된 내용을 간단히 설명해주세요 -->

## 🎯 목적 (Purpose)

<!-- 이 변경이 필요한 이유를 설명해주세요 -->

## 🔍 테스트 방법 (How to Test)

<!-- 이 변경사항을 테스트하는 방법을 설명해주세요 -->

- [ ] 로컬 환경에서 테스트 완료
- [ ] Android 빌드 테스트 완료
- [ ] iOS 빌드 테스트 완료 (해당되는 경우)

## ✅ 체크리스트 (Checklist)

### 필수 항목

- [ ] `npm run lint` 통과
- [ ] `npm test` 통과
- [ ] `npx tsc --noEmit` 통과
- [ ] 새로운 코드에 대한 주석 추가 (필요한 경우)
- [ ] README.md 업데이트 (필요한 경우)

### 빌드 검증

- [ ] Android Debug 빌드 성공 (`cd android && ./gradlew assembleDebug`)
- [ ] iOS Debug 빌드 성공 (macOS만 해당)

### 의존성 관련

- [ ] 새로운 의존성 추가 시 package.json에 명시
- [ ] `npm audit` 실행하여 보안 취약점 확인
- [ ] 의존성 버전 충돌 없음

### 병합 호환성

- [ ] `main` 브랜치와 충돌 없음
- [ ] 최신 `main` 브랜치 변경사항 반영됨
- [ ] 네이티브 코드 변경 시 양쪽 플랫폼 고려

## 📸 스크린샷 (Screenshots)

<!-- UI 변경사항이 있는 경우 스크린샷을 추가해주세요 -->

## 🔗 관련 이슈 (Related Issues)

<!-- 관련된 이슈가 있다면 링크를 추가해주세요 -->
Closes #

## 📝 추가 정보 (Additional Information)

<!-- 리뷰어가 알아야 할 추가 정보가 있다면 작성해주세요 -->

## 🚨 주의사항 (Warnings)

<!-- 병합 후 주의해야 할 사항이 있다면 작성해주세요 -->

---

### 리뷰어를 위한 참고사항

이 PR을 리뷰할 때 [병합 호환성 검토 문서](../MERGE_COMPATIBILITY_REVIEW.md)를 참고해주세요.
