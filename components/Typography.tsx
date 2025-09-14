import { Text,StyleSheet, TextStyle } from "react-native";

export function CustomeTitle({title,titleStyle}:{title:string,titleStyle?: TextStyle;}) {
    return ( <Text style={[styles.title, titleStyle]}>
          {title}
        </Text> );
}
export function CustomeSubTitle({subtitle,subtitleStyle}:{subtitle:string,subtitleStyle?: TextStyle;}) {
    return ( <Text style={[styles.subtitle, subtitleStyle]}>
          {subtitle}
        </Text>);
}

const styles = StyleSheet.create({
    title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
    subtitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#4F46E5',
    marginBottom: 8,
  },
})