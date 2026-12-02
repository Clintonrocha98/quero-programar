import { StyleSheet } from '@react-pdf/renderer'

export const styles = StyleSheet.create({
  page: {
    paddingTop: 56,
    paddingBottom: 56,
    paddingHorizontal: 56,
    fontFamily: 'Times-Roman',
    fontSize: 10,
    lineHeight: 1.35,
    color: '#000000',
  },
  name: {
    fontSize: 16,
    fontFamily: 'Times-Bold',
    textAlign: 'center',
  },
  contactLine: {
    fontSize: 10,
    textAlign: 'center',
    marginTop: 2,
  },
  linksLine: {
    fontSize: 10,
    textAlign: 'center',
    marginTop: 2,
  },
  summary: {
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 11,
    fontFamily: 'Times-Bold',
    marginTop: 12,
    marginBottom: 4,
    paddingBottom: 2,
    borderBottomWidth: 0.5,
    borderBottomColor: '#000000',
  },
  itemTitle: {
    fontFamily: 'Times-Bold',
    marginTop: 6,
  },
  technologiesLine: {
    marginTop: 1,
  },
  paragraph: {
    marginTop: 3,
  },
  bulletText: {
    marginTop: 1.5,
    paddingLeft: 24,
    textIndent: -12,
  },
  link: {
    color: '#000000',
    textDecoration: 'underline',
  },
  itemLine: {
    marginTop: 6,
  },
  normalText: {
    fontFamily: 'Times-Roman',
  },
})
