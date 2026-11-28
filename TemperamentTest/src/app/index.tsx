import { useRef, useState } from 'react';
import {
  View,
  Text,
  Button,
  Alert,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Pressable,
} from 'react-native';
import type { ScrollViewInstance } from 'react-native';

const questions = [
  "1. Ти, як правило, завжди буваєш всім задоволений?",
  "2. Тобі іноді заважають заснути різні думки?",
  "3. Чи було коли-небудь так, що тобі довірили таємницю, а ти з яких-небудь причин не зміг її зберегти?",
  "4. Чи було коли-небудь так, що тобі стає сумно без особливої причини?",
  "5. Чи любиш ти жартувати над ким-небудь?",
  "6. Чи можеш ти сказати про себе, що ти взагалі весела людина?",
  "7. Чи часто ти потребуєш допомоги інших хлопців?",
  "8. Чи часто у тебе міняється настрій?",
  "9. Якщо ти хочеш познайомитися з іншим хлопчиком або дівчинкою, то ти завжди першим починаєш розмову?",
  "10. Якщо ти опиняєшся в дурному становищі, то ти потім довго розбудовуєшся?",
  "11. Як часто ти відволікаєшся, коли робиш уроки?",
  "12. Як ти думаєш, тебе вважають веселою людиною?",
  "13. Чи траплялося тобі говорити про будь-кого погано?",
  "14. Чи можеш ти сказати, що ти трохи більше образливий людина, ніж інші?",
  "15. Чи можеш ти сказати про себе, що ти безтурботна людина?",
  "16. Чи можеш ти веселитися, не стримуючи себе, в компанії інших хлопців?",
  "17. Чи було коли-небудь так, що тебе попросили допомогти у будинку по господарству, а ти з якоїсь причини не зміг цього зробити?",
  "18. Чи буває таке, що тобі іноді більше подобається бути одному, ніж зустрічатися з іншими хлопцями?",
  "19. Чи буває таке, що, перебуваючи в суспільстві інших хлопців, ти найчастіше мовчиш?",
  "20. Чи буває, що ти так хвилюєшся, що не можеш всидіти на місці?",
  "21. Чи буває, що у тебе без особливої причини паморочиться голова?",
  "22. Чи бувало таке, щоб ти коли-небудь грубо розмовляв з батьками?",
  "23. Чи буває так, що твоє серце починає сильно битися, навіть якщо ти майже не хвилюєшся?",
  "24. Тобі подобалася б така робота, де все треба робити дуже швидко?",
  "25. Тобі часом сняться страшні сни?",
  "26. У тебе часом буває таке відчуття, що тобі все набридло?",
  "27. Чи був хоча б раз у твоєму житті випадок, коли тобі було дуже погано?",
  "28. Чи буває так, що іноді тебе майже все дратує?",
  "29. Тобі подобається перебувати в голосливій та веселій компанії?",
  "30. Тобі подобається жартувати і розповідати веселі історії своїм друзям?",
  "31. Тобі завжди подобається грати з іншими хлопцями?",
  "32. Ти можеш без особливих зусиль розвеселити компанію нудьгуючих?",
  "33. Ти любиш часто ходити в гості?",
  "34. Ти любиш іноді похвалитися?",
  "35. Ти коли-небудь порушував правила поведінки в Коледжі?",
  "36. Ти коли-небудь говорив неправду?",
  "37. Ти іноді відчуваєш себе втомленим без особливої причини?",
  "38. Ти зазвичай швидко приймаєш рішення?",
  "39. Ти завжди їж все, що тобі дають?",
  "40. Ти завжди виконуєш те, що тобі кажуть?",
  "41. Ти жартуєш іноді в групі, особливо якщо там немає вчителя?",
  "42. Ти дуже розбудовуєшся, коли тебе дають за що-небудь?",
  "43. Тебе взагалі легко образити або засмутити?",
  "44. Коли тебе про щось просять, тобі завжди важко відмовляти?",
  "45. Коли тебе про що-небудь запитують, ти найчастіше швидко знаходиш відповідь?",
  "46. Буваєш ти дуже сердитим, дратівливим?",
  "47. Чи буває таке, що тобі не хочеться брати участь в загальному святкуванні?",
  "48. Кажеш ти іноді перше, що спадає на думку?",
  "49. Буває, що ти відчуваєш себе самотнім?",
  "50. Коли хто-небудь кричить на тебе, ти теж кричиш у відповідь?",
  "51. На тебе впливає погода?",
  "52. Ти зазвичай соромишся заговорити першим з незнайомими людьми?",
  "53. Ти майже завжди впевнений, що впораєшся зі справою, за яку взявся?",
  "54. Ти часто спохвачуєшся, коли вже пізно?",
  "55. Тобі іноді здається, що важко отримати справжнє задоволення від компанії?"
];

export default function IndexScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const questionTabsRef = useRef<ScrollViewInstance>(null);
  const [answers, setAnswers] = useState<(number | null)[]>(() =>
    Array(questions.length).fill(null),
  );

  const selectQuestion = (index: number) => {
    setCurrentIndex(index);
    questionTabsRef.current?.scrollTo({
      x: Math.max(0, (index - 2) * 48),
      animated: true,
    });
  };

  const handleAnswer = (points: number) => {
    const nextAnswers = [...answers];
    nextAnswers[currentIndex] = points;
    setAnswers(nextAnswers);

    if (currentIndex < questions.length - 1) {
      selectQuestion(currentIndex + 1);
      return;
    }

    const unansweredIndex = nextAnswers.findIndex((answer) => answer === null);
    if (unansweredIndex !== -1) {
      selectQuestion(unansweredIndex);
      Alert.alert('Ще є питання без відповіді', 'Перейдіть до них за допомогою вкладок.');
      return;
    }

    showResult(nextAnswers.reduce<number>((total, answer) => total + (answer ?? 0), 0));
  };

  const showResult = (finalScore: number) => {
    let resultTitle = "";
    let resultDescription = "";

    if (finalScore <= 13) {
      resultTitle = "Інтроверт";
      resultDescription = "Ви занурені в себе. Характерна поведінка, пов'язана з комфортною самітністю, внутрішніми роздумами. Задумливі, тихі і наглядові.";
    } else if (finalScore <= 27) {
      resultTitle = "Флегматик-інтроверт";
      resultDescription = "Ви товариська людина, обернена до зовнішнього світу. Стабільна особистість, повільна, спокійна, пасивна, обережна, надійна.";
    } else if (finalScore <= 40) {
      resultTitle = "Холерик-інтроверт";
      resultDescription = "Спілкуєтеся, коли Вам це потрібно. Нестабільна особистість, збудлива, нестримана, агресивна, імпульсивна, але активна.";
    } else {
      resultTitle = "Меланхолік-інтроверт";
      resultDescription = "Нестабільна особистість, тривожна, песимістична, зовні стримана, але в душі надзвичайно емоційна, чутлива, схильна до тривоги.";
    }

    Alert.alert(
      "Результат: " + resultTitle,
      `Сума балів: ${finalScore}\n\n${resultDescription}`,
      [{ text: "Пройти тест знову", onPress: resetTest }]
    );
  };

  const resetTest = () => {
    setAnswers(Array(questions.length).fill(null));
    selectQuestion(0);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.header}>Опитувальник Айзенка (EPI)</Text>
        <Text style={styles.counter}>Питання {currentIndex + 1} / {questions.length}</Text>

        <ScrollView
          ref={questionTabsRef}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.questionTabs}
          accessibilityLabel="Вкладки питань">
          {questions.map((_, index) => {
            const isSelected = currentIndex === index;
            const isAnswered = answers[index] !== null;

            return (
              <Pressable
                key={index}
                onPress={() => selectQuestion(index)}
                accessibilityRole="tab"
                accessibilityLabel={`Питання ${index + 1}${isAnswered ? ', є відповідь' : ', без відповіді'}`}
                accessibilityState={{ selected: isSelected }}
                style={[
                  styles.questionTab,
                  isAnswered && styles.questionTabAnswered,
                  isSelected && styles.questionTabActive,
                ]}>
                <Text style={[styles.questionTabText, isSelected && styles.questionTabTextActive]}>
                  {index + 1}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={styles.questionCard}>
          <Text style={styles.questionText}>{questions[currentIndex]}</Text>
        </View>

        <View style={styles.buttonsContainer}>
          <View style={styles.buttonWrapper}>
            <Button title="ТАК (+)" color="#4CAF50" onPress={() => handleAnswer(1)} />
          </View>
          <View style={styles.buttonWrapper}>
            <Button title="ІНОДІ" color="#FF9800" onPress={() => handleAnswer(0.5)} />
          </View>
          <View style={styles.buttonWrapper}>
            <Button title="НІ (-)" color="#F44336" onPress={() => handleAnswer(0)} />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  scrollContent: {
    padding: 20,
    justifyContent: 'center',
    flexGrow: 1,
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
    marginTop: 10,
    color: '#333',
  },
  counter: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 30,
    color: '#666',
  },
  questionTabs: {
    gap: 8,
    paddingHorizontal: 2,
    paddingBottom: 20,
  },
  questionTab: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#D0D0D0',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  questionTabAnswered: {
    borderColor: '#4CAF50',
    backgroundColor: '#E8F5E9',
  },
  questionTabActive: {
    borderColor: '#208AEF',
    backgroundColor: '#208AEF',
  },
  questionTabText: {
    color: '#555555',
    fontSize: 14,
    fontWeight: '600',
  },
  questionTabTextActive: {
    color: '#FFFFFF',
  },
  questionCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    minHeight: 150,
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 40,
  },
  questionText: {
    fontSize: 18,
    textAlign: 'center',
    lineHeight: 26,
    color: '#222',
  },
  buttonsContainer: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    minHeight: 150,
  },
  buttonWrapper: {
    marginBottom: 15,
  }
});