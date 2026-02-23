import { useEffect, useState } from "react";
import CustomCheckbox from "@mfc/nobi-components/common/CustomCheckbox";
import { ButtonCommon } from "@mfc/nobi-components/common/button/Button";
import { useGetSettingNoti } from "@mfc/nobi-hooks/account/useGetSettingNoti";
import { useUpdateSettingNoti } from "@mfc/nobi-hooks/account/useUpdateSettingNoti";
import { useTranslations } from "next-intl";

const SetupNoti = () => {
  const t = useTranslations()
  const [loading, setLoading] = useState<boolean>(false);
  const [requestGetSettingNoti] = useGetSettingNoti();
  const [requestUpdateSettingNoti] = useUpdateSettingNoti();

  const listSettingNoti = [
    {
      key: "zalo",
      label: t('IDS_ZALO_NOTIFICATIONS'),
      list: [
        {
          label: t('IDS_CLASS_SCHEDULE_NOTIFICATIONS'),
          description: t('IDS_NEW_CLASS_NOTIFICATIONS'),
          key: "zalo.lessonSchedule",
        },
        {
          label: t('IDS_GENERAL_REMINDERS'),
          description: t('IDS_CLASS_TASK_NOTIFICATIONS'),
          key: "zalo.generalReminder",
        },
        {
          label: t('IDS_COURSE_UPDATES'),
          description: t('IDS_COURSE_UPDATE_NOTIFICATIONS'),
          key: "zalo.courseAndNews",
        }
      ]

    },
    {
      key: "email",
      label: t('IDS_EMAIL_NOTIFICATIONS'),
      list: [
        {
          label: t('IDS_CLASS_SCHEDULE_NOTIFICATIONS'),
          description: t('IDS_NEW_CLASS_NOTIFICATIONS'),
          key: "email.lessonSchedule",
        },
        {
          label: t('IDS_GENERAL_REMINDERS'),
          description: t('IDS_CLASS_TASK_NOTIFICATIONS'),
          key: "email.generalReminder",
        },
        {
          label: t('IDS_COURSE_UPDATES'),
          description: t('IDS_COURSE_UPDATE_NOTIFICATIONS'),
          key: "email.courseAndNews",
        }
      ]
    },
  ];
  const [data, setData] = useState<any>({});

  const getSettingNotiAsync = async () => {
    await requestGetSettingNoti(
      setLoading,
      (res: any) => {
        setData({
          ...res.settings
        });
      },
      () => {
      },
    )
  }
  useEffect(() => {
    getSettingNotiAsync();
  }, []);

  const convertData = (val: any) => {
    if (val != null) {
      return val.toString();
    }
    return "false";
  };
  const onSetupNotiAsync = async () => {
    let dataRequest = {
      settings: {
        ['zalo.lessonSchedule']: convertData(data['zalo.lessonSchedule']),
        ['zalo.generalReminder']: convertData(data['zalo.generalReminder']),
        ['zalo.courseAndNews']: convertData(data['zalo.courseAndNews']),
        ['email.lessonSchedule']: convertData(data['email.lessonSchedule']),
        ['email.generalReminder']: convertData(data['email.generalReminder']),
        ['email.courseAndNews']: convertData(data['email.courseAndNews']),
      }
    };
    await requestUpdateSettingNoti(
      dataRequest,
      setLoading,
      () => {
        getSettingNotiAsync();
      },
      () => {
      },
    )
  };
  const onClickCheckBox = (e: any, attribute: string) => {
    setData((prev: any) => {
      prev[attribute] = e.target.checked?.toString() || "false";
      return { ...prev };
    })
  };

  return (
    <div className="bg-white rounded-lg p-2 md:p-5 font-inter-400 text-16-24">
      <div className="text-primary text-20-28 md:text-24-32 font-inter-700 pb-3 md:pb-5 border-b">{t('IDS_NOTIFICATION_SETTINGS')}</div>
      <div className="pt-3 md:pt-5 flex flex-col gap-4 md:gap-5">
        {
          listSettingNoti.map((it: any) => {
            return (
              <div className="flex flex-col gap-2 md:gap-5" key={it.key}>
                <div className="flex items-center gap-2 md:gap-3">
                  <span className="text-14-20 md:text-16-24 font-inter-700">{it.label}</span>
                  <span className='bg-[#FEF1F1] px-2 py-1 rounded text-12-16 md:text-14-20 font-inter-500 text-[#EC3A39]'>{t('IDS_COMING_SOON')}</span>
                </div>
                <div className="flex flex-col gap-2 md:gap-5">
                  {
                    (it?.list || []).map((child: any) => {
                      return (
                        <CustomCheckbox
                          key={child.key}
                          label={<div>
                            <div className="text-14-20 md:text-16-24 font-inter-400">{child.label}</div>
                            <div className="text-14-20 md:text-16-24 font-inter-400 italic">{child.description}</div>
                          </div>}
                          disable
                          onClickCheckBox={(el: any) => onClickCheckBox(el, child.key)}
                          checkbox={data[child.key] == "true"}
                        />
                      )
                    })
                  }
                </div>
              </div>
            );
          })
        }
        <div className="flex flex-col justify-center md:flex-row gap-5">
          <div className="flex gap-1">
            <ButtonCommon
              title={t('IDS_SAVE_CHANGES')}
              size={"s"}
              onClick={onSetupNotiAsync}
              disabled={loading || true}
              bgOnHover={"#FD7D9E"}
              buttonType={"secondary"}
              classCustom="!text-white opacity-[0.6] w-full md:w-auto"
            />
          </div>
        </div>
      </div>
    </div>

  );

};

export default SetupNoti;
