/**
 * 銀髮俱樂先修班 11/28・11/29 — 自動建立 Google 表單 + 回應試算表
 * 用法：到 https://script.google.com 新增專案 → 貼上本檔 → 執行 createForm → 授權
 * 執行完到「執行記錄」複製整段 JSON 貼回給 Claude。
 */
function createForm() {
  const form = FormApp.create('銀髮俱樂先修班 11/28・11/29 活動報名');
  form.setDescription('11/28 微景觀-家／11/29 植栽-繽紛｜限 20 名，額滿為止');
  try { form.setPublished(true); } catch (e) {}
  form.setAcceptingResponses(true);

  const items = {
    name:          form.addTextItem().setTitle('姓名').setRequired(true),
    phone:         form.addTextItem().setTitle('聯絡電話').setRequired(true),
    session:       form.addMultipleChoiceItem().setTitle('參加場次')
                     .setChoiceValues(['11/28 微景觀-家', '11/29 植栽-繽紛', '兩場都參加']).setRequired(true),
    identity:      form.addMultipleChoiceItem().setTitle('參加身分')
                     .setChoiceValues(['65歲以上長者', '身心障礙手冊領用者', '自費住戶']).setRequired(true),
    companion:     form.addMultipleChoiceItem().setTitle('是否有陪伴者一同參加？')
                     .setChoiceValues([
                       '否',
                       '是，共用一份材料',
                       '是，陪伴者滿65歲-各一份免費',
                       '是，陪伴者未滿65歲-自費獨立一份'
                     ]),
    companionName: form.addTextItem().setTitle('陪伴者姓名'),
    note:          form.addParagraphTextItem().setTitle('備註')
  };

  const ss = SpreadsheetApp.create('銀髮俱樂先修班 11/28・11/29 報名回應');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  const resp = form.createResponse();
  resp.withItemResponse(items.name.createResponse('x'));
  resp.withItemResponse(items.phone.createResponse('x'));
  resp.withItemResponse(items.session.createResponse('11/28 微景觀-家'));
  resp.withItemResponse(items.identity.createResponse('65歲以上長者'));
  resp.withItemResponse(items.companion.createResponse('否'));
  resp.withItemResponse(items.companionName.createResponse('x'));
  resp.withItemResponse(items.note.createResponse('x'));
  const ids = resp.toPrefilledUrl().match(/entry\.\d+/g);

  const keys = Object.keys(items);
  const entries = {};
  keys.forEach((k, i) => entries[k] = ids[i]);

  const formId = form.getPublishedUrl().match(/\/d\/e\/([^/]+)\//)[1];
  Logger.log(JSON.stringify({ formId, entries }, null, 2));
  Logger.log('表單編輯：' + form.getEditUrl());
  Logger.log('回應試算表：' + ss.getUrl());
}
