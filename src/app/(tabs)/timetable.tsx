import { SectionList, Text, View } from 'react-native';
import ClassCard from '../../components/ClassCard';

export default function Timetable() {
  const timetable = [
    {
      title: 'Monday',
      data: [
        { subject: 'Mobile App Development', time: '9:00 AM', room: 'Lab 2' },
        { subject: 'Database Systems', time: '11:00 AM', room: 'Room 12' },
        { subject: 'Statistics', time: '1:00 PM' },
      ],
    },
    {
      title: 'Tuesday',
      data: [
        { subject: 'Operating Systems', time: '9:00 AM', room: 'Room 5' },
        { subject: 'Software Engineering', time: '10:30 AM', room: 'Room 8' },
      ],
    },
    {
      title: 'Wednesday',
      data: [
        { subject: 'Mobile App Development Lab', time: '10:00 AM', room: 'Lab 2' },
        { subject: 'Islamic Studies', time: '12:00 PM', room: 'Room 3' },
      ],
    },
  ];

  return (
    <View style={{ flex: 1, padding: 20, paddingTop: 50 }}>
      <SectionList
        sections={timetable}
        keyExtractor={(item, index) => item.subject + index}
        renderSectionHeader={({ section }) => (
          <Text style={{ fontSize: 22, fontWeight: 'bold', paddingTop: 10 }}>
            {section.title} ({section.data.length})
          </Text>
        )}
        renderItem={({ item }) => (
          <ClassCard subject={item.subject} time={item.time} room={item.room} />
        )}
      />
    </View>
  );
}