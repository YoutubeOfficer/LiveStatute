/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { StatusBar, StyleSheet, Text, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider, // 안전 영역(노치, 상태바 등)을 처리하는 컴포넌트
} from 'react-native-safe-area-context';

function App() {
  // 사용자의 디바이스가 다크모드인지 라이트모드인지 감지
  const isDarkMode = useColorScheme() === 'dark';

  return (
    // 안전 영역 처리를 위한 최상위 래퍼
    <SafeAreaProvider>
      {/* 상태바 스타일 설정 (다크모드면 흰색 텍스트, 라이트모드면 검은색 텍스트) */}
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      
      {/* 메인 컨테이너 - 화면 전체를 차지하며 중앙에 내용을 배치 */}
      <View style={styles.container}>
        {/* 실제 표시될 텍스트 */}
        <Text style={styles.title}>Hello World!</Text>
      </View>
    </SafeAreaProvider>
  );
}

// 스타일 정의
const styles = StyleSheet.create({
  container: {
    flex: 1,                    // 화면 전체 영역을 차지
    justifyContent: 'center',   // 세로 방향으로 중앙 정렬
    alignItems: 'center',       // 가로 방향으로 중앙 정렬
    backgroundColor: '#fff',    // 배경색을 흰색으로 설정
  },
  title: {
    fontSize: 24,               // 글자 크기 24px
    fontWeight: 'bold',         // 글자 굵게 설정
    color: '#333',              // 글자 색상을 진한 회색으로 설정
  },
});

export default App;
