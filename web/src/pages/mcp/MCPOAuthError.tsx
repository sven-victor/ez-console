/**
 * Copyright 2025 Sven Victor
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import React from 'react';
import { Result } from 'antd';
import { useTranslation } from 'react-i18next';
import { createStyles } from 'antd-style';

const useStyle = createStyles(({ css, isDarkMode }) => ({
  container: css`
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    ${isDarkMode ? css`
      background: #424242;
    ` : css`
      background: #f0f2f5;
    `}
  `,
}));

const MCPOAuthError: React.FC = () => {
  const { t } = useTranslation();
  const { styles } = useStyle();

  return (
    <div className={styles.container}>
      <Result
        status="error"
        title={t('mcpOAuth.errorTitle', { defaultValue: 'Authorization request invalid' })}
        subTitle={t('mcpOAuth.invalidRequest', { defaultValue: 'The authorization request is invalid.' })}
      />
    </div>
  );
};

export default MCPOAuthError;
