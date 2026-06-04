import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  header: {
    backgroundColor: '#2544AD',
    paddingVertical: 35,
    alignItems: 'center',
    marginHorizontal: 10,
    marginTop: 10,
    borderRadius: 15,
  },
  headerText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  subTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#555',
    textAlign: 'center',
    marginTop: 15,
  },
  resumeText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 5,
  },
  scrollContent: {
    paddingBottom: 120,
  },
  gridContainer: {
    backgroundColor: '#E9F0F8',
    marginHorizontal: 15,
    borderRadius: 10,
    paddingVertical: 20,
  },
  grid: {
    paddingHorizontal: 20,
    gap: 20,
  },
  gridRow: {
    flexDirection: 'row',
    gap: 20,
  },
  noteBox: {
    flex: 1,
    height: 70,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    paddingHorizontal: 5,
  },
  noteBoxSelected: {
    borderWidth: 2,
    borderColor: '#2544AD',
    backgroundColor: '#F0F4FF',
  },
  emptyBox: {
    backgroundColor: 'transparent',
    elevation: 0,
    shadowOpacity: 0,
  },
  noteText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#000',
    textAlign: 'center',
  },
  actionButtonsInline: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 25,
    gap: 15,
  },
  inlineActionButton: {
    flex: 1,
    backgroundColor: '#DCE6F5',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    elevation: 2,
  },
  actionTextInline: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#000',
  },
  footerSticky: {
    position: 'absolute',
    bottom: 25,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 20,
  },
  backButton: {
    flex: 1,
    backgroundColor: '#DCE6F5',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    elevation: 3,
  },
  backButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#000',
  },
  newNoteButton: {
    flex: 1,
    backgroundColor: '#2544AD',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    elevation: 3,
  },
  newNoteButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  tableContainer: {
  width: '100%',
  paddingHorizontal: 15,
},

tableRow: {
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: '#6692d9',
  paddingVertical: 10,
  paddingHorizontal: 8,
  borderRadius: 8,
  marginBottom: 1,
},

tableCellName: {
  flex: 3,
  color: '#fff',
  fontSize: 16,
  fontWeight: '600',
},

tableButton: {
  flex: 1,
  backgroundColor: '#2544AD',
  paddingVertical: 7,
  borderRadius: 6,
  marginHorizontal: 10,
  alignItems: 'center',
},

tableButtonText: {
  color: '#fff',
  fontSize: 13,
  fontWeight: '700',
},

tableDeleteButton: {
  flex: 1,
  backgroundColor: '#DC2626',
  paddingVertical: 7,
  borderRadius: 6,
  marginHorizontal: 2,
  alignItems: 'center',
},

tableDeleteButtonText: {
  color: '#fff',
  fontSize: 13,
  fontWeight: '700',
},
logoContainer: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 8,
},
emptyMessage: {
  color: '#94A3B8',
  fontSize: 15,
  textAlign: 'center',
  marginTop: 24,
  lineHeight: 22,
},
modalOverlay: {
  flex: 1,
  backgroundColor: 'rgba(0,0,0,0.6)',
  justifyContent: 'center',
  alignItems: 'center',
},

modalSheet: {
  width: '85%',
  backgroundColor: '#0F2440',
  borderRadius: 16,
  padding: 20,
},

modalTitle: {
  color: '#fff',
  fontSize: 20,
  fontWeight: '700',
  textAlign: 'center',
  marginBottom: 16,
},

modalConfirmButton: {
  backgroundColor: '#2563EB',
  borderRadius: 10,
  paddingVertical: 13,
  alignItems: 'center',
  marginTop: 10,
},

modalConfirmText: {
  color: '#fff',
  fontSize: 15,
  fontWeight: '700',
},

modalCancelButton: {
  paddingVertical: 13,
  alignItems: 'center',
  marginTop: 8,
},

modalCancelText: {
  color: '#94A3B8',
  fontSize: 15,
  fontWeight: '600',
},
});